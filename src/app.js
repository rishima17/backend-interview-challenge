const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
require('dotenv').config();

const taskRoutes = require('./routes/tasks.js');
const syncRoutes = require('./routes/sync.js');
const errorHandler = require('./middleware/errorHandler.js');

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use('/api/tasks', taskRoutes);
app.use('/api/sync', syncRoutes);

// error handler
app.use(errorHandler);

module.exports = app;
