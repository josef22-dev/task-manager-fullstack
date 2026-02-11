const db = require('../database');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const SECRET = 'minha_chave_super_secreta';

exports.register = (req, res) => {
    const { name, email, password } = req.body;

    const hash = bcrypt.hashSync(password, 8);

    db.run(
        'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
        [name, email, hash],
        function (err) {
            if (err) return res.status(400).json({ error: 'User already exists' });
            res.json({ message: 'User created' });
        }
    );
};

exports.login = (req, res) => {
    const { email, password } = req.body;

    db.get('SELECT * FROM users WHERE email = ?', [email], (err, user) => {
        if (!user) return res.status(404).json({ error: 'Invalid email' });

        const valid = bcrypt.compareSync(password, user.password);
        if (!valid) return res.status(401).json({ error: 'Invalid password' });

        const token = jwt.sign({ id: user.id }, SECRET, { expiresIn: '1d' });
        res.json({ token });
    });
};

exports.listUsers = (req, res) => {
    db.all('SELECT id, name, email FROM users', [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
};

exports.deleteUser = (req, res) => {
    const { id } = req.params;

    db.run(
        'DELETE FROM users WHERE id = ?',
        [id],
        function (err) {
            if (err) return res.status(400).json({ error: err.message });

            if (this.changes === 0) {
                return res.status(404).json({ error: 'User not found' });
            }

            res.json({ message: 'User deleted successfully' });
        }
    );
};
