const express = require('express');
const loginController = require('../controllers/loginController');
const loginRoute = express.Router();

loginRoute.post('/api/login',loginController),

module.exports = {loginRoute};