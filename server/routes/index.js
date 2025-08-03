const {
  errorInternalServer,
  errorBadRequest,
} = require("../middlewares/errorHandler");
const userRoutes = require("./user");
const blogRoutes = require("./blog");
const commentRoutes = require("./comment");
const categoryRoutes = require("./category");

const initRoutes = (app) => {
  app.use("/api/user", userRoutes);
  app.use("/api/blog", blogRoutes);
  app.use("/api/comment", commentRoutes);
  app.use("/api/category", categoryRoutes);

  app.use(errorBadRequest);
  app.use(errorInternalServer);
};

module.exports = initRoutes;
