const express = require('express');
const dotenv = require('dotenv');
// load env first
dotenv.config();

// ensure DB connects before routes are used
require('./config/db');

const app = express();
const { registerRouter } = require('./routes/register');
const { loginRoute } = require('./routes/login');
const { teacherRoute } = require('./routes/teacher');
// Middleware to parse JSON requests
app.use(express.json());

// Register routes
app.use(registerRouter);
app.use(loginRoute);
app.use(teacherRoute);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});


