const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const { env } = require('./config');
const errorHandler = require('./middleware/error.middleware');

const authRoutes = require('./routes/auth.routes');
const workLogRoutes = require('./routes/worklog.routes');
const feedbackRoutes = require('./routes/feedback.routes');
const burnoutRoutes = require('./routes/burnout.routes');
const alertRoutes = require('./routes/alert.routes');
const analyticsRoutes = require('./routes/analytics.routes');
const employeeRoutes = require('./routes/employee.routes');
const managerRoutes = require('./routes/manager.routes');
const hrRoutes = require('./routes/hr.routes');
const user =require('./routes/user.routes');


mongoose.set('strictQuery', true);

const app = express();

/* -------------------- GLOBAL MIDDLEWARE -------------------- */

app.use(cors());
app.use(express.json());

/* -------------------- HEALTH CHECK -------------------- */

app.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    status: 'OK',
    environment: env.NODE_ENV,
    message: 'Backend + DB running successfully'
  });
});

/* -------------------- ROUTES (MUST COME FIRST) -------------------- */

app.use('/api/auth', authRoutes);
app.use('/api/worklogs', workLogRoutes);
app.use('/api/feedback', feedbackRoutes);
app.use('/api/burnout', burnoutRoutes);
app.use('/api/alerts', alertRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/employee', employeeRoutes);
app.use('/api/manager', managerRoutes);
app.use('/api/hr', hrRoutes);
app.use('/api/users', user);


/* -------------------- 404 HANDLER (LAST ROUTE) -------------------- */

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

/* -------------------- CENTRAL ERROR HANDLER -------------------- */

app.use(errorHandler);

module.exports = app;
