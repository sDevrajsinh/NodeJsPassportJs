const User = require('../models/User');
const bcrypt = require('bcryptjs');
const passport = require('passport');

// @desc    Register new user
// @route   POST /register
const signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    let errors = [];

    if (!name || !email || !password) {
      errors.push({ msg: 'Please enter all fields' });
    }

    if (password.length < 6) {
      errors.push({ msg: 'Password must be at least 6 characters' });
    }

    if (errors.length > 0) {
      res.render('register', {
        errors,
        name,
        email,
        password
      });
    } else {
      const user = await User.findOne({ email: email });
      if (user) {
        errors.push({ msg: 'Email already exists' });
        res.render('register', {
          errors,
          name,
          email,
          password
        });
      } else {
        const newUser = new User({
          name,
          email,
          password
        });

        const salt = await bcrypt.genSalt(10);
        newUser.password = await bcrypt.hash(password, salt);
        await newUser.save();

        req.flash('success_msg', 'You are now registered and can log in');
        res.redirect('/login');
      }
    }
  } catch (error) {
    console.error('Signup error:', error.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Login user
// @route   POST /login
const signin = (req, res, next) => {
  passport.authenticate('local', {
    successRedirect: '/blogs',
    failureRedirect: '/login',
    failureFlash: true
  })(req, res, next);
};

// @desc    Logout user
// @route   GET /logout
const logout = (req, res, next) => {
  req.logout((err) => {
    if (err) { return next(err); }
    req.flash('success_msg', 'You are logged out');
    res.redirect('/login');
  });
};

module.exports = { signup, signin, logout };
