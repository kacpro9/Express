const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  const token = req.headers["Authorization"];

  if (token) {
    try {
      const veriffied = jwt.verify(token, process.env.TOKEN_KEY);

      req.userId = veriffied._id;
      next();
    } catch {
      res.status(401).json({ message: "Invalid token" });
    }
  } else {
    res.status(400).json({ message: "Access denied" });
  }
};
