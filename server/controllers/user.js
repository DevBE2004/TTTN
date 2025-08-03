const User = require("../models/user");
const bcrypt = require("bcryptjs");
const { generateToken } = require("../utils/helper");

module.exports = {
  signUp: async (req, res) => {
    const existingUser = await User.findOne({
      email: req.body.email,
      mobile: req.body.mobile,
    });
    if (existingUser)
      throw new Error("User already exists with this email or mobile");
    const user = await User.create(req.body);
    return res.json({
      success: Boolean(user),
      message: Boolean(user)
        ? "User created successfully"
        : "Failed to create user",
    });
  },
  signIn: async (req, res) => {
    const user = await User.findOne({
      email: req.body.email,
    });
    if (!user) throw new Error("User not found");
    const comparePassword = bcrypt.compareSync(
      req.body.password,
      user.password
    );
    if (!comparePassword) throw new Error("Invalid password");
    generateToken({ id: user._id, role: user.role }, res);
    return res.json({
      success: Boolean(comparePassword),
      message: Boolean(comparePassword)
        ? "User signed in successfully"
        : "Failed to sign in user",
    });
  },
  signOut: (req, res) => {
    res.clearCookie("jwt");
    return res.json({
      success: true,
      message: "User logged out successfully",
    });
  },
  updateProfile: async (req, res) => {
    const { id } = req.user;
    const user = await User.findByIdAndUpdate(
      id,
      { ...req.body, avatar: req.file?.path },
      { new: true }
    );
    if (!user) throw new Error("User not found");
    return res.json({
      success: Boolean(user),
      message: Boolean(user)
        ? "User updated successfully"
        : "Failed to update user",
    });
  },
  createUserByAdmin: async (req, res) => {
    const user = await User.create({ ...req.body, avatar: req.file?.path });
    return res.json({
      success: Boolean(user),
      message: Boolean(user)
        ? "User created successfully by admin"
        : "Failed to create user by admin",
    });
  },
  updateUserByAdmin: async (req, res) => {
    const { id } = req.params;
    const user = await User.findByIdAndUpdate(
      id,
      { ...req.body, avatar: req.file?.path },
      { new: true }
    );
    return res.json({
      success: Boolean(user),
      message: Boolean(user)
        ? "User updated successfully by admin"
        : "Failed to update user by admin",
    });
  },
  deleteUserByAdmin: async (req, res) => {
    const { id } = req.params;
    const user = await User.findByIdAndDelete(id);
    return res.json({
      success: Boolean(user),
      message: Boolean(user)
        ? "User deleted successfully by admin"
        : "Failed to delete user by admin",
    });
  },
  getUsers: async (req, res) => {
    const { page, limit, name, email, mobile, sort = "-createdAt" } = req.query;
    const users = await User.find({
      ...(name && { name: { $regex: name, $options: "i" } }),
      ...(email && { email: { $regex: email, $options: "i" } }),
      ...(mobile && { mobile: { $regex: mobile, $options: "i" } }),
    })
      .sort(sort)
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .select(["-password"]);
    const total = await User.countDocuments({
      ...(name && { name: { $regex: name, $options: "i" } }),
      ...(email && { email: { $regex: email, $options: "i" } }),
      ...(mobile && { mobile: { $regex: mobile, $options: "i" } }),
    });
    return res.json({
      success: Boolean(users),
      message: Boolean(users)
        ? "Users retrieved successfully"
        : "Failed to retrieve users",
      data: users,
      total,
    });
  },
  getUser: async (req, res) => {
    const { id } = req.params;
    const user = await User.findById(id).select(["-password"]);
    if (!user) throw new Error("User not found");
    return res.json({
      success: Boolean(user),
      message: Boolean(user)
        ? "User retrieved successfully"
        : "Failed to retrieve user",
      data: user,
    });
  },
  getCurrent: async (req, res) => {
    const { id } = req.user;
    const user = await User.findById(id).select(["-password"]);
    if (!user) throw new Error("User not found");
    return res.json({
      success: Boolean(user),
      message: Boolean(user)
        ? "User retrieved successfully"
        : "Failed to retrieve user",
      data: user,
    });
  },
};
