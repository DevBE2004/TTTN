const Blog = require("../models/blog");
const User = require("../models/user");
const Category = require("../models/category");

module.exports = {
  addBlog: async (req, res) => {
    const newBlog = await Blog.create({
      ...req.body,
      author: req.user.id,
      image: req.file?.path,
    });
    return res.json({
      success: Boolean(newBlog),
      message: Boolean(newBlog)
        ? "Blog created successfully"
        : "Failed to create blog",
    });
  },
  updateBlog: async (req, res) => {
    const updatedBlog = await Blog.findByIdAndUpdate(
      req.params.id,
      {
        ...req.body,
        image: req.file?.path,
      },
      {
        new: true,
      }
    );
    return res.json({
      success: Boolean(updatedBlog),
      message: Boolean(updatedBlog)
        ? "Blog updated successfully"
        : "Failed to update blog",
    });
  },
  deleteBlog: async (req, res) => {
    const deletedBlog = await Blog.findByIdAndDelete(req.params.id);
    return res.json({
      success: Boolean(deletedBlog),
      message: Boolean(deletedBlog)
        ? "Blog deleted successfully"
        : "Failed to delete blog",
    });
  },
  getBlog: async (req, res) => {
    const blog = await Blog.findById(req.params.id).populate([
      {
        path: "author",
        select: ["-password"],
        model: User,
      },
      { path: "category", model: Category },
    ]);
    return res.json({
      success: Boolean(blog),
      message: Boolean(blog) ? "Blog retrieved successfully" : "Blog not found",
      blog,
    });
  },
  getBlogs: async (req, res) => {
    const {
      page = 1,
      limit = 10,
      sort = "-createdAt",
      title,
      author,
      category,
      isActive,
    } = req.query;
    const skip = (page - 1) * limit;
    const queries = {
      ...(title && { title: { $regex: title, $options: "i" } }),
      ...(category && { category }),
      ...(author && { author }),
      ...(isActive !== undefined && { isActive }),
    };
    const blogs = await Blog.find(queries)
      .skip(skip)
      .limit(Number(limit))
      .sort(sort)
      .populate([
        {
          path: "author",
          select: ["-password"],
          model: User,
        },
        {
          path: "category",
          model: Category,
        },
      ]);
    const total = await Blog.countDocuments(queries);
    return res.json({
      success: Boolean(blogs),
      message: Boolean(blogs)
        ? "Blogs retrieved successfully"
        : "No blogs found",
      blogs,
      total,
    });
  },
};
