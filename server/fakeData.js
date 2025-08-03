const { faker } = require("@faker-js/faker");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const User = require("./models/user");
const Blog = require("./models/blog");
const Comment = require("./models/comment");
const Category = require("./models/category");

// Connect to MongoDB
mongoose
  .connect(process.env.DB_URL, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("MongoDB connection error:", err));

// Function to generate fake data
async function seedDatabase() {
  try {
    // Clear existing data
    await Promise.all([
      User.deleteMany({}),
      Blog.deleteMany({}),
      Comment.deleteMany({}),
      Category.deleteMany({}),
    ]);
    console.log("Cleared existing data");

    // 1. Create Categories
    const categories = [];
    for (let i = 0; i < 5; i++) {
      categories.push({
        name: faker.lorem.word(),
        description: faker.lorem.sentence(),
        isActive: true,
      });
    }
    const savedCategories = await Category.insertMany(categories);
    console.log("Created categories");

    // 2. Create Users
    const users = [];
    const hashedPassword = await bcrypt.hash("leanhtu123", 10);
    users.push({
      name: faker.person.fullName(),
      email: "leantu2004@gmail.com",
      mobile: faker.phone.number(),
      password: hashedPassword,
      role: "ADMIN",
      isActive: true,
      avatar: faker.image.avatar(),
    });

    // Tạo 9 user
    for (let i = 0; i < 9; i++) {
      users.push({
        name: faker.person.fullName(),
        email: faker.internet.email(),
        mobile: faker.phone.number(),
        password: hashedPassword,
        role: "USER",
        isActive: true,
        avatar: faker.image.avatar(),
      });
    }
    const savedUsers = await User.insertMany(users);
    console.log("Created users");

    // 3. Create Blogs
    const blogs = [];
    for (let i = 0; i < 20; i++) {
      blogs.push({
        title: faker.lorem.sentence(),
        author: savedUsers[Math.floor(Math.random() * savedUsers.length)]._id,
        content: faker.lorem.paragraphs(3),
        image: faker.image.url(),
        category:
          savedCategories[Math.floor(Math.random() * savedCategories.length)]
            ._id,
        isActive: true,
      });
    }
    const savedBlogs = await Blog.insertMany(blogs);
    console.log("Created blogs");

    // 4. Create Comments
    const comments = [];
    for (let i = 0; i < 30; i++) {
      comments.push({
        content: faker.lorem.sentence(),
        author: savedUsers[Math.floor(Math.random() * savedUsers.length)]._id,
        blog: savedBlogs[Math.floor(Math.random() * savedBlogs.length)]._id,
        isActive: true,
        parentComment: null,
      });
    }
    const savedComments = await Comment.insertMany(comments);
    console.log("Created comments");

    // 5. Create Replies (nested comments)
    const replies = [];
    for (let i = 0; i < 10; i++) {
      replies.push({
        content: faker.lorem.sentence(),
        author: savedUsers[Math.floor(Math.random() * savedUsers.length)]._id,
        blog: savedBlogs[Math.floor(Math.random() * savedBlogs.length)]._id,
        isActive: true,
        parentComment:
          savedComments[Math.floor(Math.random() * savedComments.length)]._id,
      });
    }
    const savedReplies = await Comment.insertMany(replies);

    // Update parent comments with replies
    for (const reply of savedReplies) {
      await Comment.updateOne(
        { _id: reply.parentComment },
        { $push: { replies: reply._id } }
      );
    }
    console.log("Created replies and updated parent comments");

    console.log("Database seeding completed successfully");
  } catch (error) {
    console.error("Error seeding database:", error);
  } finally {
    mongoose.connection.close();
  }
}

// Run the seed function
seedDatabase();
