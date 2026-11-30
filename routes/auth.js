const express = require('express');
const bcrypt = require('bcrypt');
const rateLimit = require('express-rate-limit');

const router = express.Router();

// Limit repeated login attempts
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-8',
  legacyHeaders: false
});

// Show login page
router.get('/login', (req, res) => {
  res.render('login', {
    title: 'Admin Login',
    error: null
  });
});

// Check administrator password
router.post('/login', loginLimiter, async (req, res, next) => {
  try {
    const password = req.body.password || '';
    const hash = process.env.ADMIN_PASSWORD_HASH;

    if (!hash) {
      return res.status(503).send('Admin login is not configured');
    }

    const correctPassword = await bcrypt.compare(password, hash);

    if (!correctPassword) {
      return res.status(401).render('login', {
        title: 'Admin Login',
        error: 'Incorrect password'
      });
    }

    // Create a fresh session after successful login
    req.session.regenerate((error) => {
      if (error) return next(error);

      req.session.isAdmin = true;

      req.session.save((error) => {
        if (error) return next(error);
        res.redirect('/vehicles');
      });
    });

  } catch (error) {
    next(error);
  }
});

// Log out
router.post('/logout', (req, res, next) => {
  req.session.destroy((error) => {
    if (error) return next(error);

    res.clearCookie('mygarage.sid');
    res.redirect('/');
  });
});

module.exports = router;