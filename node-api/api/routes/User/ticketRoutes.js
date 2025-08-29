const express = require("express");
const router = express.Router();
const ticketController = require("../../controller/User/ticketController");
const UserAuthCheck = require("../../middleware/checkAuthUser");

router.post("/add", UserAuthCheck, ticketController.addTicket);
router.get("/ticket/:id", UserAuthCheck, ticketController.getTicketsByEventId);
router.get("/detail/:id", UserAuthCheck, ticketController.getticketDetail);

module.exports = router;
