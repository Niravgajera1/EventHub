const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const Event = require("./eventModel");

const ticket = sequelize.define(
  "ticket",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4, // or Sequelize.UUIDV4
      primaryKey: true,
      allowNull: false,
    },
    event_id: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: Event,
        key: "id",
      },
    },
    total_tickets: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    price: {
      type: DataTypes.DOUBLE,
      allowNull: false,
    },
    status: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
      allowNull: false,
    },
    person: {
      type: DataTypes.INTEGER,
      defaultValue: 1,
    },
    type: {
      // Use string enum values; MySQL ENUM requires string literals
      type: DataTypes.ENUM('1', '2'), // '1' = normal, '2' = vip
      allowNull: false,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = ticket;
