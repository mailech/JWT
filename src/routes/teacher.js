const express = require('express');
const jwt = require('jsonwebtoken');
const teacherRoute = express.Router();
const {teacherController} = require('../controllers/teacherController');
const { authmiddleware } = require('../middlewares/authmiddleware');


teacherRoute.post('/api/teacher/create',authmiddleware, teacherController);

exports.teacherRoute = teacherRoute;