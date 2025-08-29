const express = require("express");
const router = express.Router();
const eventController = require("../../controller/admin/eventController");
const adminAuthMiddleware = require("../../middleware/checkAuthAdmin");

router.get("/list", adminAuthMiddleware, eventController.listEvents);
router.get("/detail/:id", adminAuthMiddleware, eventController.detailEvent);
router.put(
  "/change-status/:id",
  adminAuthMiddleware,
  eventController.changeStatus
);

module.exports = router;
