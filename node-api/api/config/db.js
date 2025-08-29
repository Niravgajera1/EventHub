const { Sequelize } = require("sequelize");
require("dotenv").config();

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASS,
  {
    host: process.env.DB_HOST,
    dialect: process.env.DB_DIALECT,
    pool: {
      max: 10, // max connections in pool
      min: 0, // min connections
      acquire: 30000, // max time (ms) to get a connection
      idle: 10000, // max time (ms) a connection can be idle
    },
  }
);

module.exports = sequelize;
