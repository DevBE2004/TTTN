const Category = require("../models/category");

module.exports = {
  addCategory: async (req, res) => {
    const category = await Category.findOne({ name: req.body.name });
    if (category) throw new Error("Category already exists");
    const newCategory = await Category.create(req.body);
    return res.json({
      success: Boolean(newCategory),
      message: Boolean(newCategory)
        ? "Category added successfully"
        : "Failed to add category",
    });
  },
  updateCategory: async (req, res) => {
    const editCategory = await Category.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
      }
    );
    return res.json({
      success: Boolean(editCategory),
      message: Boolean(editCategory)
        ? "Category updated successfully"
        : "Failed to update category",
    });
  },
  deleteCategory: async (req, res) => {
    const deleteCategory = await Category.findByIdAndDelete(req.params.id);
    return res.json({
      success: Boolean(deleteCategory),
      message: Boolean(deleteCategory)
        ? "Category deleted successfully"
        : "Failed to delete category",
    });
  },
  getCategory: async (req, res) => {
    const category = await Category.findById(req.params.id);

    return res.json({
      success: Boolean(category),
      data: Boolean(category) ? category : null,
      message: Boolean(category)
        ? "Category retrieved successfully"
        : "Category not found",
    });
  },
  getCategories: async (req, res) => {
    const { page = 1, limit = 10, sortBy = "createdAt", name, isActive } = req.query;
    const categories = await Category.find({
      ...(name && { name: { $regex: name, $options: "i" } }),
      ...(isActive !== undefined && { isActive })
    })
      .skip((page - 1) * limit)
      .limit(limit)
      .sort(sortBy);
    return res.json({
      success: Boolean(categories && categories.length),
      data: Boolean(categories && categories.length) ? categories : null,
      message: Boolean(categories && categories.length)
        ? "Categories retrieved successfully"
        : "No categories found",
    });
  },
};
