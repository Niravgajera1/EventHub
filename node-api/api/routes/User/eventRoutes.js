const express = require("express");
const router = express.Router();
const eventController = require("../../controller/User/eventController");
const checkAuthUser = require("../../middleware/checkAuthUser");
const imageUpload = require("../../middleware/imageUpload");

const Upload = imageUpload({
  coverImage: "uploads/events",
  image: "uploads/events", // alternate
  file: "uploads/events", // alternate
  photo: "uploads/events", // alternate
  picture: "uploads/events", // alternate
});

router.post(
  "/create",
  checkAuthUser,
  Upload.fields([
    { name: "coverImage", maxCount: 1 },
    { name: "image", maxCount: 1 },
    { name: "file", maxCount: 1 },
    { name: "photo", maxCount: 1 },
    { name: "picture", maxCount: 1 },
  ]),
  eventController.createEvent
);

router.get("/list", eventController.getAllEvents);

router.get("/detail/:id", checkAuthUser, eventController.getEventbyId);

router.put(
  "/change-status/:id",
  checkAuthUser,
  eventController.enableDisableEventById
);

router.get("/get-events", checkAuthUser, eventController.getUsersEvents);

module.exports = router;
