var express = require('express');
var router = express.Router();
const passport = require('passport')
/* GET users listing. */
router.get('/', function (req, res, next) {
  res.send('respond with a resource');
});

//module.exports = router;


//const express = require("express");
//const passport = require("passport");

//const router = express.Router();

// Login
router.post("/login", (req, res, next) => {
  passport.authenticate("local", (err, user, info) => {

    if (err) {
      return next(err);
    }

    if (!user) {
      return res.status(401).json({
        success: false,
        message: info?.message || "Login failed"
      });
    }

    req.logIn(user, (err) => {

      if (err) {
        return next(err);
      }

      return res.json({
        success: true,
        user: {
          id: user.id,
          username: user.username
        }
      });
    });

  })(req, res, next);
});

// Current logged-in user
router.get("/me", (req, res) => {

  if (!req.isAuthenticated()) {
    return res.status(401).json({
      success: false,
      message: "Not authenticated"
    });
  }

  res.json({
    success: true,
    user: {
      id: req.user.id,
      username: req.user.username
    }
  });
});

// Logout
router.post("/logout", (req, res, next) => {

  req.logout((err) => {

    if (err) {
      return next(err);
    }

    req.session.destroy((err) => {

      if (err) {
        return next(err);
      }

      res.clearCookie("bmsc.sid");

      res.json({
        success: true,
        message: "Logged out successfully"
      });
    });
  });
});

module.exports = router;
