const { Op, where } = require("sequelize");
const eventCategoryModel = require("../../model/eventCategoryModel");
const niv = require("node-input-validator");

//Cereate Event Category
exports.createEventCategory = async (req, res) => {
  try {
    if (!req.admin) {
      return res.status(403).json({ message: "Access denied" });
    }

    const v = new niv.Validator(req.body, {
      title: "required|string|minLength:3|maxLength:100",
    });

    const matched = await v.check();
    if (!matched) {
      return res.status(422).json({ errors: v.errors });
    }

    // 3. Create category
    const category = await eventCategoryModel.create({
      title: req.body.title,
    });

    return res.status(201).json({
      message: "Event category created successfully.",
      data: category,
    });
  } catch (error) {
    console.error("Error creating category:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

//Get All Categories
exports.getAllCategories = async (req, res) => {
  try {
    if (!req.admin) {
      return res.status(403).json({ message: "Access denied" });
    }

    const { search, status, page = 1, limit = 10 } = req.query;

    let whereClause = {};

    if (search) {
      whereClause[Op.or] = [{ title: { [Op.like]: `%${search}%` } }];
    }

    if (status) {
      whereClause["status"] = parseInt(status);
    }

    const pageNumber = parseInt(page, 10);
    const pageSize = parseInt(limit, 10);
    const offset = (pageNumber - 1) * pageSize;

    const { rows: category, count: totalItem } =
      await eventCategoryModel.findAndCountAll({
        where: whereClause,
        order: [["createdAt", "DESC"]],
        attributes: ["id", "title", "status"],
        offset: offset,
        limit: pageSize,
      });

    return res.status(200).json({
      message: "List of categories fetched successfully.",
      data: category,
      pagination: {
        currentPage: pageNumber,
        totalPages: Math.ceil(totalItem / pageSize),
        totalCount: totalItem,
      },
    });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error." });
  }
};

//Get Detail Of category
exports.getDetailOfCategory = async (req, res) => {
  try {
    const id = req.params.id;

    if (!req.admin) {
      return res.status(403).json({ message: "Access denied" });
    }

    const category = await eventCategoryModel.findByPk(id, {
      attributes: ["id", "title", "status"],
    });

    if (!category) {
      return res.status(404).json({ message: "Category not found" });
    }

    return res.status(200).json({
      message: "Category details fetched successfully.",
      data: category,
    });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error." });
  }
};

//Update Category
exports.updateCategory = async (req, res) => {
  try {
    const id = req.params.id;
    if (!req.admin) {
      return res.status(403).json({ message: "Access denied" });
    }

    const { title } = req.body;

    const category = await eventCategoryModel.update(
      { title: title },
      { where: { id: id } }
    );

    if (!category) {
      return res.status(404).json({ message: "Category Not Found" });
    }

    return res.status(200).json({
      message: "Category updated successfully.",
    });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error." });
  }
};

//Update Status Of Category
exports.updateStatus = async (req, res) => {
  try {
    const id = req.params.id;

    // Access control
    if (!req.admin) {
      return res.status(403).json({ message: "Access denied" });
    }

    // Validate status
    const parsedStatus = parseInt(req.body.status);
    if (![1, 2].includes(parsedStatus)) {
      return res
        .status(400)
        .json({ message: "Invalid status value. Must be 1 or 2." });
    }

    // Check if category exists
    const category = await eventCategoryModel.findByPk(id);
    if (!category) {
      return res.status(404).json({ message: "Category not found" });
    }

    // Update status
    await category.update({ status: parsedStatus });

    const statusLabel = parsedStatus === 1 ? "Active" : "Inactive";

    return res.status(200).json({
      message: `Status changed to ${statusLabel}`,
      category,
    });
  } catch (error) {
    console.error("Error updating status:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

//DropDown For Category
exports.dropDownForCategory = async (req, res) => {
  try {
    const category = await eventCategoryModel.findAll({
      where: { status: 1 },
      attributes: ["id", "title"],
      order: [["createdAt", "DESC"]],
    });

    return res.status(200).json({
      message: "OK",
      data: category,
    });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error." });
  }
};
