const { Op } = require("sequelize");
const UserModel = require("../../model/userModel");
const emailHelper = require("../../helper/email");

//List Of Users
exports.listUser = async (req, res) => {
  try {
    const { search, status, role, page = 1, limit = 10 } = req.query;

    let whereClause = {};

    if (search) {
      whereClause[Op.or] = [
        { first_name: { [Op.like]: `%${search}%` } },
        { last_name: { [Op.like]: `%${search}%` } },
        { email: { [Op.like]: `%${search}%` } },
      ];
    }

    if (status) {
      whereClause.status = { [Op.eq]: status };
    }

    if (role) {
      whereClause.role = { [Op.eq]: role };
    }

    const pageNumber = parseInt(page, 10);
    const pageSize = parseInt(limit, 10);
    const offset = (pageNumber - 1) * pageSize;

    const { rows: users, count: totalItems } = await UserModel.findAndCountAll({
      where: whereClause,
      attributes: [
        "id",
        "first_name",
        "last_name",
        "email",
        "role",
        "isVerified",
      ],
      limit: pageSize,
      offset: offset,
      order: [["createdAt", "DESC"]],
    });

    return res.status(200).json({
      message: "Users listed successfully",
      data: users,
      pagination: {
        totalItems,
        totalPages: Math.ceil(totalItems / pageSize),
        currentPage: pageNumber,
        pageSize,
      },
    });
  } catch (error) {
    console.error("Error listing users:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

//Get User By Id
exports.detailUserById = async (req, res) => {
  try {
    const userId = req.params.id;

    const user = await UserModel.findByPk(userId, {
      attributes: [
        "id",
        "first_name",
        "last_name",
        "email",
        "role",
        "documentId",
        "isVerified",
      ],
    });

    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }

    // Convert Sequelize instance to plain JS object
    const userData = user.toJSON();

    // If documentId is not empty, build full URL
    if (userData.documentId && userData.documentId !== "") {
      userData.documentId = `${process.env.SITE_URL}${process.env.DOCUMENT}${userData.documentId}`;
    }

    return res.status(200).json({
      // success: true,
      message: "User details retrieved successfully",
      data: userData,
    });
  } catch (error) {
    console.log("Error getting user by id:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

//Approve Organizer Account
exports.approveOrganizerAccount = async (req, res) => {
  try {
    const userId = req.params.id;

    const user = await UserModel.findByPk(userId);

    if (!user || !user.role === "organizer") {
      return res.status(404).json({ message: "User not found" });
    }

    await user.update({ isVerified: true });

    const emailData = {
      first_name: user.first_name,
      last_name: user.last_name,
    };

    const subject = "Your Account Has Been Approved";

    const emailHtml = await emailHelper.emailTemplate(emailData, 4); // template type 3 = event created
    await emailHelper.sendMail(user.email, subject, emailHtml);

    return res
      .status(200)
      .json({ message: "Organizer account approved successfully" });
  } catch (error) {
    console.log("Error approving organizer account:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};
