const EventModel = require("../../model/eventModel");
const CategoryModel = require("../../model/eventCategoryModel");
const emailHelper = require("../../helper/email");
const niv = require("node-input-validator");
const UserModel = require("../../model/userModel");
const { Op } = require("sequelize");

// Create a new event
exports.createEvent = async (req, res) => {
  try {
    const objValidation = new niv.Validator(req.body, {
      title: "required",
      category: "required",
      description: "required",
      date: "required",
      time: "required",
      address: "required",
      duration: "required|integer|min:1",
      city: "required",
      capacity: "required",
    });

    const matched = await objValidation.check();

    if (!matched) {
      return res
        .status(422)
        .send({ message: "Validation error", errors: objValidation.errors });
    }

    const {
      title,
      category,
      description,
      date,
      time,
      address,
      duration,
      city,
      capacity,
    } = req.body;

    // Validate category
    const existCategory = await CategoryModel.findOne({
      where: { id: category, status: 1 },
    });

    if (!existCategory) {
      return res.status(404).json({ message: "Invalid category" });
    }

    // Ensure user is organizer
    if (req.user.role !== "organizer") {
      return res.status(401).json({
        status: false,
        message: "Unauthorized user",
      });
    }

    // Check for duplicate event
    const duplicateEvent = await EventModel.findOne({
      where: {
        address,
        date,
        time,
      },
    });

    if (duplicateEvent) {
      return res.status(409).json({
        message:
          "An event is already scheduled at this address, date and time.",
      });
    }

    // Handle image upload (single field: 'coverImage')
    let coverImage = "";
    // Prefer single upload field file
    if (req.file && req.file.filename) {
      coverImage = req.file.filename;
    } else if (req.files) {
      // Preferred field name
      if (Array.isArray(req.files.coverImage) && req.files.coverImage.length) {
        coverImage = req.files.coverImage[0].filename;
      }
    }

    // Create event
    const newEvent = await EventModel.create({
      organizer: req.user.id,
      category,
      title,
      description,
      date,
      time,
      address,
      duration,
      city,
      coverImage,
      capacity,
    });

    // Send response fast
    res.status(201).json({
      message: "Event created successfully",
    });

    // Send email in background
    setImmediate(async () => {
      try {
        const emailData = {
          UserName: `${req.user.first_name} ${req.user.last_name}`,
          EventName: title,
          EventDate: date,
          EventTime: time,
          EventAddress: address,
        };

        const subject = "Your Event Has Been Created Successfully";

        const emailHtml = await emailHelper.emailTemplate(emailData, 3);
        await emailHelper.sendMail(req.user.email, subject, emailHtml);
      } catch (err) {
        console.error("Error sending event creation email:", err.message);
      }
    });
  } catch (error) {
    console.error("Error in createEvent:", error.message);
    return res.status(500).json({ message: "Internal server error" });
  }
};

// Get all events
exports.getAllEvents = async (req, res) => {
  try {
    const { search, city, category, date, page = 1, limit = 20 } = req.query;

    let queryOptions = { status: "approved" };

    if (search) {
      queryOptions.title = { [Op.like]: `%${search}%` };
    }
    if (city) {
      queryOptions.city = city;
    }
    if (category) {
      queryOptions.category = category;
    }
    if (date) {
      queryOptions.date = date;
    }

    const offset = (page - 1) * limit;

    const { rows: events, count: totalItems } =
      await EventModel.findAndCountAll({
        where: queryOptions,
        include: [
          {
            model: UserModel,
            as: "creator", // matches Event.belongsTo(User, { as: 'creator' })
            attributes: ["first_name", "last_name", "email"],
          },
          {
            model: CategoryModel,
            as: "eventCategory", // matches Event.belongsTo(Category, { as: 'eventCategory' })
            attributes: ["title"],
          },
        ],
        attributes: ["id", "title", "date", "time", "duration", "coverImage"],
        offset: offset,
        limit: parseInt(limit),
        order: [["createdAt", "DESC"]],
      });

    // 🔥 Add full URL for coverImage if it exists
    const updatedEvents = events.map((event) => {
      const eventData = event.toJSON();
      if (eventData.coverImage && eventData.coverImage.trim() !== "") {
        eventData.coverImage = `${process.env.SITE_URL}${process.env.EVENTS}${eventData.coverImage}`;
      }
      return eventData;
    });

    return res.status(200).json({
      message: "OK",
      data: updatedEvents,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(totalItems / limit),
        totalItems,
      },
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

// Get Event By ID
exports.getEventbyId = async (req, res) => {
  try {
    const id = req.params.id;
    let event = await EventModel.findByPk(id, {
      include: [
        {
          model: UserModel,
          as: "creator", // matches Event.belongsTo(User, { as: 'creator' })
          attributes: ["first_name", "last_name", "email"],
        },
        {
          model: CategoryModel,
          as: "eventCategory", // matches Event.belongsTo(Category, { as: 'eventCategory' })
          attributes: ["title", "id"],
        },
      ],
      attributes: [
        "id",
        "title",
        "description",
        "date",
        "time",
        "address",
        "duration",
        "coverImage",
        "capacity",
        "createdAt",
      ],
    });

    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    // Convert Sequelize instance to JSON
    let eventData = event.toJSON();

    // Update coverImage path
    if (eventData.coverImage && eventData.coverImage.trim() !== "") {
      eventData.coverImage = `${process.env.SITE_URL}${process.env.EVENTS}${eventData.coverImage}`;
    }

    return res.status(200).json({
      message: "OK",
      data: eventData,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

// Enable or Disable an event by ID
exports.enableDisableEventById = async (req, res) => {
  try {
    const eventId = req.params.id;

    // Find event by ID
    const event = await eventModel.findByPk(eventId);

    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    // Toggle isEnabled value
    const newStatus = !event.isEnabled;

    await event.update({ isEnabled: newStatus });

    return res.status(200).json({
      message: `Event ${newStatus ? "enabled" : "disabled"} successfully`,
      isEnabled: newStatus,
    });
  } catch (error) {
    console.error("Error toggling event status:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

// Event That organizer has created
exports.getUsersEvents = async (req, res) => {
  try {
    const userId = req.user.id;

    let { page = 1, limit = 10, search = "", status } = req.query;

    page = parseInt(page);
    limit = parseInt(limit);

    // Build filter
    const where = { organizer: userId };

    if (status) {
      where.status = status;
    }

    if (search) {
      where[Op.or] = [
        { title: { [Op.like]: `%${search}%` } },
        { description: { [Op.like]: `%${search}%` } },
      ];
    }

    // Get total count + paginated rows
    const { count, rows } = await EventModel.findAndCountAll({
      where,
      include: [
        {
          model: CategoryModel,
          as: "eventCategory",
          attributes: ["id", "title"],
        },
      ],
      attributes: [
        "id",
        "title",
        "description",
        "date",
        "time",
        "address",
        "duration",
        "city",
        "capacity",
        "coverImage",
        "status",
        "isEnabled",
        "createdAt",
      ],
      order: [["createdAt", "DESC"]],
      limit,
      offset: (page - 1) * limit,
    });

    // Format coverImage URLs
    const userEvents = rows.map((event) => {
      const data = event.toJSON();
      if (data.coverImage && data.coverImage.trim() !== "") {
        data.coverImage = `${process.env.SITE_URL}${process.env.EVENTS}${data.coverImage}`;
      }
      return data;
    });

    return res.status(200).json({
      message: "ok",
      data: userEvents,
      page,
      limit,
      total: count,
      totalPages: Math.ceil(count / limit),
    });
  } catch (error) {
    console.error("❌ Error fetching user's events:", error);
    return res.status(500).json({
      success: false,
      message: "Server error while fetching user's events",
    });
  }
};
