const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const User = require("./userModel")
const Event = require("./eventModel")
const Ticket = require("./ticketModel")

const order = sequelize.define("order", {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4, // or Sequelize.UUIDV4
        primaryKey: true,
        allowNull: false,
    },
    user_id: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
            model: User, // reference actual model to avoid table name mismatch
            key: "id",
        },
    },
    event_id: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
            model: Event,
            key: "id"
        }
    },
    ticket_id: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
            model: Ticket,
            key: "id"
        }
    },
    total_price: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    total_ticket: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    status: {
        type: DataTypes.INTEGER, // 0=pending, 1=success, 2=failed
        allowNull: false,
        defaultValue: 0,
        validate: {
            isIn: [[0, 1, 2]],
        },
    },
}, {
    timestamps: true
})

module.exports = order;