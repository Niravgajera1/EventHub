const sequelize = require("../config/db");
const User = require("./userModel");
const Event = require("./eventModel");
const Category = require("./eventCategoryModel");
const ticket = require("./ticketModel");

// User has many events
User.hasMany(Event, {
  foreignKey: "organizer",
  as: "events",
});

//Category has many Events
Category.hasMany(Event, {
  foreignKey: "category",
  as: "eventCategory",
});

// Event Has many tickets
Event.hasMany(ticket, {
  foreignKey: "event_id",
  as: "tickets",
});

//Ticket Belongs to One Event
ticket.belongsTo(Event, {
  foreignKey: "event_id",
  as: "eventTickets",
});

// Event belongs to one category
Event.belongsTo(Category, {
  foreignKey: "category",
  as: "eventCategory",
});

// Event belongs to one user
Event.belongsTo(User, {
  foreignKey: "organizer",
  as: "creator",
});

module.exports = {
  User,
  Event,
  Category,
  sequelize,
};
