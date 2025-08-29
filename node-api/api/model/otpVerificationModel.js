const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const otpVerification = sequelize.define("OtpVerifications", {
  email: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  code: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  createdAt: {
    type: DataTypes.DATE,
    defaultValue: new Date(),
  },
  updatedAt: {
    type: DataTypes.DATE,
    defaultValue: new Date(),
  },
});

module.exports = otpVerification;
