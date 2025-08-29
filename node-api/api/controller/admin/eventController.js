const eventModel = require("../../model/eventModel");
const UserModel = require("../../model/userModel");
const CategoryModel = require("../../model/eventCategoryModel");
const { Op } = require("sequelize");
const emailHelper = require("../../helper/email");

//Listing of All Events
exports.listEvents = async (req, res) => {
  try {
    let { page = 1, limit = 10, search = "", status } = req.query;

    page = parseInt(page);
    limit = parseInt(limit);

    // Build filter conditions
    const where = {};

    if (status) {
      where.status = status; // e.g. "draft", "published"
    }

    if (search) {
      where[Op.or] = [
        { title: { [Op.like]: `%${search}%` } },
        { description: { [Op.like]: `%${search}%` } },
      ];
    }

    // Get total count + paginated results
    const { count, rows } = await eventModel.findAndCountAll({
      where,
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
      attributes: [
        "id",
        "title",
        "date",
        "time",
        "duration",
        "coverImage",
        "status",
      ],
      order: [["createdAt", "DESC"]],
      limit,
      offset: (page - 1) * limit,
    });

    // Convert Sequelize instances to plain objects + modify image path
    const updatedEvents = rows.map((event) => {
      const eventData = event.toJSON();
      if (eventData.coverImage && eventData.coverImage.trim() !== "") {
        eventData.coverImage = `${process.env.SITE_URL}${process.env.EVENTS}${eventData.coverImage}`;
      }
      return eventData;
    });

    return res.status(200).json({
      page,
      limit,
      total: count,
      totalPages: Math.ceil(count / limit),
      data: updatedEvents,
    });
  } catch (error) {
    console.error("❌ Error fetching events:", error);
    res.status(500).json({
      success: false,
      message: "Server error while fetching events",
    });
  }
};

// Get Event Detail By Id
exports.detailEvent = async (req, res) => {
  try {
    const id = req.params.id;

    let event = await eventModel.findByPk(id, {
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
        "status",
        "capacity",
        "isEnabled",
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

//Change Status Of Event
exports.changeStatus = async (req, res) => {
  try {
    const id = req.params.id;
    const { status, reason } = req.body;

    // Fetch current event
    const event = await eventModel.findByPk(id, {
      include: [
        {
          model: UserModel,
          as: "creator",
          attributes: ["first_name", "last_name", "email"],
        },
      ],
      attributes: [
        "id",
        "title",
        "date",
        "time",
        "address",
        "status",
        "reason",
      ],
    });

    if (!event) {
      return res.status(404).json({ message: "Event Not Found" });
    }

    // ❌ If already approved, prevent status change
    if (event.status === "approved") {
      return res.status(400).json({
        message: "Approved events cannot change status",
      });
    }

    // ❌ If rejecting, reason is required
    if (status === "rejected" && (!reason || reason.trim() === "")) {
      return res.status(422).json({
        message: "Reason is required when rejecting an event",
      });
    }

    // ✅ Update event
    await event.update({
      status,
      reason: status === "rejected" ? reason : null, // save reason only if rejected
    });

    // ✅ Send response fast
    res.status(200).json({
      message: "Event status updated successfully",
    });

    // ✅ Background email notification
    setImmediate(async () => {
      try {
        const emailData = {
          UserName: `${event.creator.first_name} ${event.creator.last_name}`,
          EventName: event.title,
          Reason: reason || "",
        };

        let subject;
        let templateType;

        if (status === "approved") {
          subject = "Your Event Has Been Approved 🎉";
          templateType = 5; // template ID for approved event
        } else if (status === "rejected") {
          subject = "Your Event Has Been Rejected ❌";
          templateType = 6; // template ID for rejected event
        }

        const emailHtml = await emailHelper.emailTemplate(
          emailData,
          templateType
        );

        await emailHelper.sendMail(event.creator.email, subject, emailHtml);
      } catch (err) {
        console.error("Error sending event status email:", err.message);
      }
    });
  } catch (error) {
    console.error("Error updating event status:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};
