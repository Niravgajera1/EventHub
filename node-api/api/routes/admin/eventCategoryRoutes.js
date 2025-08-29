const express = require("express");
const router = express.Router();
const eventCategoryController = require("../../controller/admin/eventCategoryController");
const AdminCheckAuth = require("../../middleware/checkAuthAdmin");

router.post(
  "/create",
  AdminCheckAuth,
  eventCategoryController.createEventCategory
);

router.get("/list", AdminCheckAuth, eventCategoryController.getAllCategories);

router.get(
  "/detail/:id",
  AdminCheckAuth,
  eventCategoryController.getDetailOfCategory
);

router.put(
  "/update/:id",
  AdminCheckAuth,
  eventCategoryController.updateCategory
);

router.put(
  "/change-status/:id",
  AdminCheckAuth,
  eventCategoryController.updateStatus
);

router.get("/dropdown", eventCategoryController.dropDownForCategory);

module.exports = router;
