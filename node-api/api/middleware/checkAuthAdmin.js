const jwt = require("jsonwebtoken");
const AdminModel = require("../model/adminModel");

module.exports = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(403).json({ message: "You are not authorized" });
    }

    const token = authHeader.split(" ")[1];

    if (!token) {
      return res.status(403).json({ message: "You are not authorized" });
    }

    const decodedToken = await jwt.verify(token, process.env.JWT_SECRET_KEY);

    // Check if the token has admin role
    if (decodedToken.role !== "admin") {
      return res.status(403).json({ message: "Admin access required" });
    }

    const admin = await AdminModel.findOne({
      where: { id: decodedToken.id },
    });

    if (!admin) {
      return res
        .status(401)
        .json({ message: "Authentication failed. Please try again." });
    }

    req.admin = admin;
    next();
  } catch (error) {
    return res.status(500).json({
      message: "Authentication failed",
      error: error.message,
    });
  }
};
