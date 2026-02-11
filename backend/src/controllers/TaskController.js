const db = require('../database');

exports.create = (req, res) => {
    const { title } = req.body;

    db.run(
        'INSERT INTO tasks (title, completed, user_id) VALUES (?, ?, ?)',
        [title, false, req.userId],
        function (err) {
            if (err) return res.status(400).json(err);
            res.json({ id: this.lastID, title});
        }
    );
}

exports.list = (req, res) => {
    db.all('SELECT * FROM tasks WHERE user_id = ?', [req.userId], (err, rows) => {
        res.json(rows);
    });
}

exports.update = (req, res) => {
    const { id } = req.params;
    const { completed } = req.body;

    db.run(
        'UPDATE tasks SET completed = ? WHERE id = ?',
        [completed, id],
        () => res.json({ success: true })
    );
}

exports.delete = (req, res) => {
    const { id } = req.params;

    db.run('DELETE FROM tasks WHERE id = ?', [id], () =>
        res.json({ success: true })
    );
}
