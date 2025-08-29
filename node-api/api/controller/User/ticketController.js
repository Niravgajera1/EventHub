const TicketModel = require("../../model/ticketModel");
const { Op } = require("sequelize");
const niv = require("node-input-validator");
const EventModel = require("../../model/eventModel");

//Create a new ticket
exports.addTicket = async (req, res) => {
  try {
    const objValidation = new niv.Validator(req.body, {
      event_id: "required",
      total_ticket: "required|integer",
      price: "required|numeric",
      person: "required",
      type: "required|in:1,2",
    });

    const matched = await objValidation.check();

    if (!matched) {
      return res
        .status(422)
        .send({ message: "Validation error", errors: objValidation.errors });
    }

    const { event_id, total_ticket, price, person, type } = req.body;
    // Map API field total_ticket -> DB column total_tickets
    const total_tickets = total_ticket;

    // 👤 logged-in user (assuming you attach it from JWT/auth middleware)
    const userId = req.user.id;

    // 🔍 Check if event exists and belongs to logged-in user
    const event = await EventModel.findOne({
      where: { id: event_id, organizer: userId },
    });

    if (!event) {
      return res.status(403).send({
        message: "You are not allowed to add tickets for this event.",
      });
    }

    if (event.status !== "approved") {
      return res.status(400).send({
        message: "Tickets can only be added when the event is approved.",
      });
    }

    // 🔍 Check if a ticket with the same event_id and type already exists
    const existingTicket = await TicketModel.findOne({
      where: {
        event_id,
        type,
      },
    });

    if (existingTicket) {
      return res.status(409).send({
        message: `A ticket for this event with type ${type} already exists.`,
      });
    }

    // ✅ Create new ticket if validations pass
    const newTicket = await TicketModel.create({
      event_id,
      total_tickets, // correct column name in DB/model
      price,
      person,
      type,
    });

    return res
      .status(201)
      .send({ message: "Ticket created successfully", data: newTicket });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
      error: error.message,
    });
  }
};

//Get Tickets By Event ID
exports.getTicketsByEventId = async (req, res) => {
  try {
    const eventId = req.params.id;
    console.log(eventId);
    const tickets = await TicketModel.findAll({
      where: { event_id: eventId },
      attributes: ["id", "type", "price", "person"],
    });

    return res.status(200).json({
      message: "Ok",
      data: tickets,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

//get ticket by detail
exports.getticketDetail = async (req, res) => {
  try {
    const id = req.params.id;

    const ticket = await TicketModel.findByPk(id, {
      attributes: ["id", "event_id", "total_ticket", "price", "person"],
    });

    if (!ticket) {
      return res.status(404).json({
        message: "Not Found",
      });
    }

    return res.status(200).json({
      message: "OK",
      data: ticket,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
    });
  }
};
