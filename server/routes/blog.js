const router = require("express").Router();
const Joi = require("joi");
const { upload } = require("../configs/cloudinary");
const {  stringReq, file } = require("../middlewares/joiSchema");
const validateInfo = require("../middlewares/validateInfo");
const {verifyToken, isAdmin} = require("../middlewares/verifyToken");
const { addBlog, updateBlog, deleteBlog, getBlog, getBlogs } = require("../controllers/blog");

router.post("/add", upload.single('image'),validateInfo(Joi.object({
  title: stringReq,
  content: stringReq,
  category: stringReq,
  image: file,
})), verifyToken, isAdmin, addBlog)

router.put("/update/:id", upload.single('image'),validateInfo(Joi.object({
  title: stringReq,
  content: stringReq,
  category: stringReq,
  image: file,
  isActive: Joi.boolean().optional(),
})), verifyToken, isAdmin, updateBlog)

router.delete("/delete/:id", verifyToken, isAdmin, deleteBlog)
router.get("/:id", getBlog)
router.get("/", getBlogs)

module.exports = router;