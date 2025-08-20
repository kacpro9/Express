const User = require("../models/UserModel");
const bcrypt = require("bcrypt");

module.exports = {
  create: (req, res) => {
    const newUser = User(req.body);
    newUser
      .save()
      .then(() => {
        res.redirect("/blog");
      })
      .catch((err) => {
        if (err.code === 11000) {
          res.render("userViews/signupUser", {
            error: true,
            message: "User already exists.",
            user: req.body,
          });
        }
      });
  },
  login: (req, res) => {
    User.findOne({ email: req.body.email })
      .then((user) => {
        if (!user) {
          res.render("userViews/loginUser", {
            error: true,
            message: "User not found.",
            user: req.body,
          });
          return;
        }

        bcrypt.compare(req.body.password, user.password, (err, logged) => {

          if (err) {
            res.render("userViews/loginUser", {
              error: true,
              message: "Login error.",
              user: { email: req.body.email, password: "" },
            });
            return;
          }

          if (logged) {
            const token = user.generateAuthToken(user);
            res.cookie("AuthToken", token);
            res.redirect("/blog");
          } else {
            res.render("userViews/loginUser", {
              error: true,
              message: "Login Data do not exist.",
              user: { email: req.body.email, password: "" },
            });
            return;
          }
        });
      })
      .catch((err) => {
        res.send(err);
      });
  },
  logout: (_req, res) => {
    res.clearCookie("AuthToken");
    res.redirect("/user/login");
  }
};
