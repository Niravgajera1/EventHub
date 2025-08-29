const AdminModel = require("../../model/adminModel");
const niv = require("node-input-validator");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

//CREATE ADMIN
exports.createAdmin = async (req, res) => {
  try {
    // Validate input
    const objValidation = new niv.Validator(req.body, {
      name: "required|string",
      email: "required|email",
      password: "required|minLength:6",
    });

    const matched = await objValidation.check();
    if (!matched) {
      return res.status(422).json({
        message: "Validation error",
        errors: objValidation.errors,
      });
    }

    const { name, email, password } = req.body;

    // Check if admin with this email already exists
    const existingAdmin = await AdminModel.findOne({
      where: { email: email.toLowerCase().trim() },
    });

    if (existingAdmin) {
      return res.status(409).json({
        message: "Admin with this email already exists",
      });
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create the admin
    const newAdmin = await AdminModel.create({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      password: hashedPassword,
    });

    // Return success response (excluding password)
    const adminResponse = {
      id: newAdmin.id,
      name: newAdmin.name,
      email: newAdmin.email,
      createdAt: newAdmin.createdAt,
      updatedAt: newAdmin.updatedAt,
    };

    return res.status(201).json({
      message: "Admin created successfully",
      admin: adminResponse,
    });
  } catch (error) {
    console.error("createAdmin error:", error);
    return res.status(500).json({
      message: "Internal server error",
      error: error.message || error,
    });
  }
};

//LOGIN ADMIN
exports.loginAdmin = async (req, res) => {
  try {
    // Validate input
    const objValidation = new niv.Validator(req.body, {
      email: "required|email",
      password: "required",
    });

    const matched = await objValidation.check();
    if (!matched) {
      return res.status(422).json({
        message: "Validation error",
        errors: objValidation.errors,
      });
    }

    const { email, password } = req.body;

    // Find admin by email
    const adminData = await AdminModel.findOne({
      where: { email: email.toLowerCase().trim() },
    });

    if (!adminData) {
      return res.status(403).json({
        message: "Invalid credentials",
      });
    }

    // Compare password
    const isPasswordValid = await bcrypt.compare(password, adminData.password);
    if (!isPasswordValid) {
      return res.status(403).json({
        message: "Invalid credentials",
      });
    }

    // Generate JWT token
    const token = jwt.sign(
      {
        id: adminData.id,
        email: adminData.email,
        role: "admin",
      },
      process.env.JWT_SECRET_KEY,
      {
        expiresIn: "7d",
      }
    );

    // Return success response
    return res.status(200).json({
      message: "Admin logged in successfully",
      token,
      admin: {
        id: adminData.id,
        name: adminData.name,
        email: adminData.email,
      },
    });
  } catch (error) {
    console.error("loginAdmin error:", error);
    return res.status(500).json({
      message: "Internal server error",
      error: error.message || error,
    });
  }
};

//GET LOGGED ADMIN DETAILS
exports.getAdminDetails = async (req, res) => {
  try {
    // Admin data is already available from middleware
    const adminData = req.admin;

    // Return admin details (excluding password)
    const adminResponse = {
      id: adminData.id,
      name: adminData.name,
      email: adminData.email,
      createdAt: adminData.createdAt,
      updatedAt: adminData.updatedAt,
    };

    return res.status(200).json({
      message: "Admin details retrieved successfully",
      admin: adminResponse,
    });
  } catch (error) {
    console.error("getAdminDetails error:", error);
    return res.status(500).json({
      message: "Internal server error",
      error: error.message || error,
    });
  }
};
