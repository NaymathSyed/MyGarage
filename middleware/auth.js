function requireAdmin(req, res, next) {

  // Check if the user is logged in as admin
  if (req.session && req.session.isAdmin) {
    return next();
  }

  // If not logged in, go to login page
  res.redirect('/login');
}

module.exports = requireAdmin;