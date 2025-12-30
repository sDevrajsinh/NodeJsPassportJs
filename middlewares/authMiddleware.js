const protect = (req, res, next) => {
  if (req.isAuthenticated()) {
    return next();
  }
  req.flash('error_msg', 'Please log in to view that resource');
  res.redirect('/login');
};

const checkAuth = (req, res, next) => {
  // Passport automatically sets req.user if authenticated
  // We don't need to do anything here as res.locals.user is set in server.js
  next();
};

module.exports = { protect, checkAuth };
