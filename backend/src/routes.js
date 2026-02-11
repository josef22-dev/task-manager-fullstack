const express = require('express');
const Auth = require('./controllers/AuthController');
const Task = require('./controllers/TaskController');
const auth = require('./middleware/auth');

const routes = express.Router();

routes.post('/register', Auth.register);
routes.post('/login', Auth.login);

routes.get('/users', auth, Auth.listUsers);
routes.delete('/users/:id', auth, Auth.deleteUser);

routes.post('/tasks', auth, Task.create);
routes.get('/tasks', auth, Task.list);
routes.put('/tasks/:id', auth, Task.update);
routes.delete('/tasks/:id', auth, Task.delete);

module.exports = routes;
