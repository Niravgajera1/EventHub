const jwt = require("jsonwebtoken");
const UserModel = require("../model/userModel");

module.exports = async (req, res, next) => {
  try {
    const token = req.headers.authorization.split(" ")[1];

    if (!token)
      return res.status(403).json({ message: "You are not authorized" });

    const decodedToken = await jwt.verify(token, process.env.JWT_SECRET_KEY);

    const user = await UserModel.findOne({
      where: { id: decodedToken.id },
    });

    if (!user) {
      return res
        .status(401)
        .json({ message: "Authentication failed. Please try again." });
    }
    req.user = user;
    next();
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};
