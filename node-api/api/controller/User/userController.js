const UserModel = require("../../model/userModel");
const OtpVerification = require("../../model/otpVerificationModel");
const Helper = require("../../helper/Helper");
const emailHelper = require("../../helper/email");
const niv = require("node-input-validator");
const path = require("path");
const bcrypt = require("bcrypt");
const { Op, fn, col, where } = require("sequelize");
const jwt = require("jsonwebtoken");

//send mail to user for verification
exports.sendVerificationEmail = async (req, res) => {
  try {
    // Validate input
    const objValidation = new niv.Validator(req.body, {
      email: "required|email",
      resend: "required|in:1,2", // 1 = send , 2 = resend
      type: "required|in:1,2", // 1 = register, 2 = forget password
    });

    const matched = await objValidation.check();
    if (!matched) {
      console.warn("Validation failed:", objValidation.errors);
      return res.status(422).json({
        message: "Validation error",
        error: objValidation.errors,
      });
    }

    const { resend, email, type } = req.body;

    // Generate OTP
    const otp = Helper.generateRandomString(6, true);

    // Save to DB
    await OtpVerification.create({
      email: email,
      code: otp,
      createdAt: new Date(),
    });

    // Determine subject based on type
    const templateConfig = {
      type, // Use type from request (1 = verification, 2 = forgot password)
      subject: type == 2 ? "Reset Your Password" : "Email Verification",
    };

    const emailData = {
      otp,
      email,
    };

    // Generate email and send
    const emailHtml = await emailHelper.emailTemplate(
      emailData,
      templateConfig.type
    );

    await emailHelper.sendMail(email, templateConfig.subject, emailHtml);

    let message = "";
    if (type == 2) {
      message =
        resend == 2
          ? "Password reset code has been resent to your email address."
          : "Password reset code has been sent to your email address.";
    } else {
      message =
        resend == 2
          ? "Verification code has been resent to your email address."
          : "Verification code has been sent to your email address.";
    }

    return res.status(200).json({ message });
  } catch (error) {
    console.error("sendVerificationEmail error:", error);
    return res.status(500).json({
      message: "Internal server error",
      error: error.message || error,
    });
  }
};

// Verify OTP
exports.checkOTP = async (req, res) => {
  const ObjValidation = new niv.Validator(req.body, {
    otp: "required|length:6",
    email: "required|email",
  });

  const matched = await ObjValidation.check();
  if (!matched) {
    return res.status(422).json({
      message: "Validation error",
      error: ObjValidation.errors,
    });
  }

  const { otp, token, email } = req.body;

  try {
    // Check OTP and token
    const loginData = await OtpVerification.findOne({
      where: {
        code: Number(otp),
        email: email,
      },
    });

    if (!loginData) {
      return res.status(402).json({
        message: "Invalid verification details, Please try again.",
      });
    }

    return res.status(200).json({
      message: "Verification code verified successfully.",
    });
  } catch (error) {
    console.error("checkOTP error:", error);
    return res.status(500).json({ message: "Internal server error", error });
  }
};

//SignUp User
exports.createUser = async (req, res) => {
  try {
    const objValidation = new niv.Validator(req.body, {
      first_name: "required",
      last_name: "required",
      email: "required|email",
      password: "required",
      role: "required|in:user,organizer",
      otp: "required",
    });

    const matched = await objValidation.check();

    if (!matched) {
      return res
        .status(422)
        .send({ message: "Validation error", errors: objValidation.errors });
    }

    const { first_name, last_name, email, password, role, otp } = req.body;

    let documentId = "";

    if (role === "organizer") {
      const documentFile = req.file || req.files?.documentId;
      if (!documentFile) {
        return res.status(400).json({
          message: "documentId file is required for organizer.",
        });
      }
      documentId = documentFile.filename || documentFile[0]?.filename || "";
    }

    const emailNormalized = email.trim().toLowerCase();

    const check = await OtpVerification.findOne({
      where: where(fn("lower", col("email")), emailNormalized),
    });

    if (!check || check.code !== Number(otp)) {
      return res.status(409).json({
        message: "Invalid OTP or Email",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await UserModel.create({
      first_name,
      last_name,
      email,
      password: hashedPassword,
      role,
      documentId,
    });

    await deleteOTP(email);

    res.status(201).json({ message: "User created successfully." });
  } catch (err) {
    console.log("Error while creating the user", err.message);
  }
};

//Login User
exports.loginUser = async (req, res) => {
  try {
    const objValidation = new niv.Validator(req.body, {
      email: "required|email",
      password: "required",
    });

    const matched = await objValidation.check();

    if (!matched) {
      return res
        .status(422)
        .send({ message: "Validation error", errors: objValidation.errors });
    }

    const { email, password } = req.body;

    const userData = await UserModel.findOne({
      where: { email },
    });

    if (!userData) {
      return res.status(403).json({
        message: "Invalid credentials",
      });
    }

    if (!(await bcrypt.compare(password, userData.password))) {
      return res.status(403).json({
        message: "Invalid credentials",
      });
    }

    if (userData.role === "organizer" && userData.isVerified == false) {
      return res.status(403).json({
        message:
          "Your account is under verification process. Please wait for approval.",
      });
    }

    const token = jwt.sign(
      { id: userData.id, email: userData.email, role: userData.role },
      process.env.JWT_SECRET_KEY,
      {
        expiresIn: "7d",
      }
    );

    return res.status(200).json({
      message: "Logged in Successfully",
      token,
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

// FORGOT PASSWORD
exports.forgotPassword = async (req, res) => {
  try {
    const ObjValidation = new niv.Validator(req.body, {
      email: "required|email",
      otp: "required|length:6",
      password: "required|minLength:6",
    });
    const matched = await ObjValidation.check();
    if (!matched) {
      return res.status(422).json({
        message: "validation error",
        error: ObjValidation.errors,
      });
    }

    const { email, otp, password } = req.body;

    const Hash_password = await bcrypt.hash(password, 8);

    const check = await OtpVerification.findOne({
      where: {
        email: email,
      },
    });

    if (!check || check.code !== Number(otp)) {
      return res.status(409).json({
        message: "Invalid OTP or Email",
      });
    }

    await UserModel.update(
      { password: Hash_password },
      {
        where: {
          email: email,
        },
      }
    );
    await deleteOTP(email);

    return res.status(200).json({
      message: "password updated successfully",
    });
  } catch (error) {
    return res.status(500).json({ message: "internal server error" });
  }
};

// UPDATE USER PROFILE
exports.updateUserProfile = async (req, res) => {
  try {
    const objValidation = new niv.Validator(req.body, {
      first_name: "required",
      last_name: "required",
      email: "required|email",
    });

    const matched = await objValidation.check();
    if (!matched) {
      return res.status(422).json({
        message: "validation error",
        error: objValidation.errors,
      });
    }
    const { first_name, last_name, email } = req.body;
    const userId = req.user.id; // Assuming you have middleware that sets this value

    const checkExistingEmail = await UserModel.findOne({
      where: { email },
      and: {
        [Op.not]: [{ id: userId }],
      },
    });

    if (checkExistingEmail) {
      return res.status(409).json({
        message: "Email already exists",
      });
    }

    await UserModel.update(
      { first_name, last_name, email },
      {
        where: {
          id: userId,
        },
      }
    );

    return res.status(200).json({
      message: "Profile Updated Successfully",
    });
  } catch (error) {
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

//Delete OTP
const deleteOTP = async (email) => {
  try {
    const deleteCount = await OtpVerification.destroy({
      where: where({ email: email }),
    });

    if (!deleteCount) {
      console.log("Unable to delete OTP");
    } else {
      console.log("OTP deleted");
    }
  } catch (error) {
    console.log("Error while deleting OTP:", error);
  }
};
