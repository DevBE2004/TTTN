const router = require("express").Router();
const Joi = require("joi");
const { stringReq, string } = require("../middlewares/joiSchema");
const validateInfo = require("../middlewares/validateInfo");
const { verifyToken } = require("../middlewares/verifyToken");
const {
  addComment,
  updateComment,
  deleteComment,
  getComment,
  getComments,
} = require("../controllers/comment");

router.post(
  "/add",
  validateInfo(
    Joi.object({
      parentCommentId: string,
      content: stringReq,
      blogId: stringReq,
    })
  ),
  verifyToken,
  addComment
);

router.put(
  "/update/:id",
  validateInfo(
    Joi.object({
      content: stringReq,
    })
  ),
  verifyToken,
  updateComment
);

router.delete("/delete/:id", verifyToken, deleteComment);

router.get("/:id", getComment)
router.get("/", getComments)
module.exports = router;
