require('dotenv').config();

const createError = require('http-errors');
const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const logger = require('morgan');
const crypto = require('crypto');

const session = require('express-session');
const MongoStore = require('connect-mongo').default;

const connectDB = require('./config/database');

const indexRouter = require('./routes/index');
const usersRouter = require('./routes/users');
const vehicleRouter = require('./routes/vehicles');
const authRouter = require('./routes/auth');

const app = express();

// Connect to MongoDB
connectDB();

// EJS setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// Middleware
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

// Sessions
app.set('trust proxy', 1);

app.use(session({
  name: 'mygarage.sid',
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,

  store: MongoStore.create({
    mongoUrl: process.env.MONGODB_URI
  }),

  cookie: {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 1000 * 60 * 60 * 2
  }
}));

// Share administrator login status with EJS
app.use((req, res, next) => {
  res.locals.isAdmin = Boolean(
    req.session && req.session.isAdmin
  );

  next();
});

// Create a CSRF token for each session
app.use((req, res, next) => {
  if (!req.session.csrfToken) {
    req.session.csrfToken = crypto.randomBytes(32).toString('hex');
  }

  res.locals.csrfToken = req.session.csrfToken;
  next();
});

// Check CSRF tokens on requests that change data
app.use((req, res, next) => {
  if (!['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method)) {
    return next();
  }

  const submittedToken = req.body && req.body._csrf;
  const sessionToken = req.session.csrfToken;

  if (
    typeof submittedToken !== 'string' ||
    !/^[a-f0-9]{64}$/.test(submittedToken) ||
    typeof sessionToken !== 'string' ||
    !/^[a-f0-9]{64}$/.test(sessionToken)
  ) {
    return res.status(403).send('Invalid security token');
  }

  const submitted = Buffer.from(submittedToken, 'hex');
  const expected = Buffer.from(sessionToken, 'hex');

  if (!crypto.timingSafeEqual(submitted, expected)) {
    return res.status(403).send('Invalid security token');
  }

  next();
});

// Routes
app.use('/', indexRouter);
app.use('/', authRouter);
app.use('/vehicles', vehicleRouter);
app.use('/users', usersRouter);

// 404 handler
app.use((req, res, next) => {
  next(createError(404));
});

// Error handler
app.use((err, req, res, next) => {
  res.locals.message = err.message;
  res.locals.error =
    req.app.get('env') === 'development' ? err : {};

  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;