const express = require("express");
const router = express.Router();
const adminUserController = require("../../controller/admin/userController");
const checkAuthAdmin = require("../../middleware/checkAuthAdmin");

router.get("/list", checkAuthAdmin, adminUserController.listUser);
router.get("/detail/:id", checkAuthAdmin, adminUserController.detailUserById);
router.put(
  "/approved-profile/:id",
  checkAuthAdmin,
  adminUserController.approveOrganizerAccount
);
module.exports = router;
