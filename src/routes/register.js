const express = require('express');
const registerRouter = express.Router();
const registerController = require('../controllers/registerController');

registerRouter.post('/api/register', registerController);

exports.registerRouter = registerRouter;