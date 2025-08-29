const express = require("express");
const app = express();
const morgan = require("morgan");
const sequelize = require("./api/config/db");
const path = require("path");
const cors = require('cors');
require("./api/model"); // Initialize model associations

// Stripe webhook must receive raw body (must be before express.json)
const orderController = require("./api/controller/User/orderController");
app.post("/api/v1/orders/webhook", express.raw({ type: "application/json" }), orderController.handleWebhook);

// Other middleware
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));
// Update uploads path to point inside node-api
const uploadsPath = path.join(__dirname, "uploads");
const templatePath = path.join(__dirname, "template");
app.use("/uploads", express.static(uploadsPath));
app.use("/template", express.static(templatePath));

//User Routes
const userRouter = require("./api/routes/User/userRoutes");
const eventRouter = require("./api/routes/User/eventRoutes");
const ticketRouter = require("./api/routes/User/ticketRoutes");
const orderRouter = require("./api/routes/User/orderRoutes")

//Admin Routes
const adminRouter = require("./api/routes/admin/adminRoutes");
const adminUserRouter = require("./api/routes/admin/userRoutes");
const adminEventCategoryRouter = require("./api/routes/admin/eventCategoryRoutes");
const adminEventRouter = require("./api/routes/admin/eventRoutes");


//USER ENDPOINTS
app.use("/api/v1/user", userRouter); // ✅ Correct usage
app.use("/api/v1/events", eventRouter);
app.use("/api/v1/tickets", ticketRouter);
app.use("/api/v1/orders", orderRouter);

//ADMIN ENDPOINTS
app.use("/api/v1/admin", adminRouter); // Admin routes
app.use("/api/v1/admin/users", adminUserRouter); // Admin users routes
app.use("/api/v1/admin/event-category", adminEventCategoryRouter); // Admin event category routes
app.use("/api/v1/admin/events", adminEventRouter); // Admin events routes

// Test DB connection and sync (do this ONCE, not inside app.use)
(async () => {
  try {
    await sequelize.authenticate();
    console.log("✅ Database connection established successfully.");

    // Optional: Sync models (auto-create tables)
    await sequelize.sync();
    console.log("✅ All models were synchronized successfully.");
  } catch (error) {
    console.error("❌ Unable to connect to the database:", error);
  }
})();

module.exports = app;
