const express = require("express");
const router = express.Router();
const userController = require("../../controller/User/userController");
const imageUpload = require("../../middleware/imageUpload");
const checkAuthUser = require("../../middleware/checkAuthUser");

const Upload = imageUpload({
  documentId: "uploads/documents",
});

router.post("/send-mail", userController.sendVerificationEmail);
router.post("/verify-email", userController.checkOTP);
router.post("/signup", Upload.single("documentId"), userController.createUser);
router.post("/login", userController.loginUser);
router.put("/forgot-password", userController.forgotPassword);
router.put("/update-profile", checkAuthUser, userController.updateUserProfile);

module.exports = router;
