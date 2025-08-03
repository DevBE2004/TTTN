const Comment = require("../models/comment");
const Blog = require("../models/blog");
const User = require("../models/user");

module.exports = {
  addComment: async (req, res) => {
    const commentData = {
      ...req.body,
      blog: req.body.blogId,
      author: req.user.id,
    };

    const parentCommentId = req.body?.parentCommentId;

    const comment = await Comment.create(commentData);

    if (parentCommentId) {
      const parentComment = await Comment.findById(parentCommentId);
      if (!parentComment) throw new Error("Parent comment not found");

      const rootParentId = parentComment.parentComment || parentCommentId;

      await Comment.findByIdAndUpdate(
        rootParentId,
        {
          $push: { replies: comment._id },
        },
        { new: true, runValidators: true }
      );

      comment.parentComment = rootParentId;
      await comment.save();
    }

    return res.json({
      success: Boolean(comment),
      message: Boolean(comment)
        ? "Comment added successfully"
        : "Failed to add comment",
    });
  },
  updateComment: async (req, res) => {
    const comment = await Comment.findById(req.params.id);
    if (!comment) throw new Error("Comment not found");
    if (comment.author.toString() !== req.user.id.toString())
      throw new Error("Unauthorized");

    const updatedComment = await Comment.findByIdAndUpdate(
      req.params.id,
      {
        content: req.body.content,
        updatedAt: Date.now(),
      },
      { new: true, runValidators: true }
    );
    // .populate({ path: "author", select: ["-password"], model: User })
    // .populate({ path: "parentComment", model: Comment });

    return res.json({
      success: Boolean(updatedComment),
      message: Boolean(updatedComment)
        ? "Comment updated successfully"
        : "Failed to update comment",
    });
  },
  deleteComment: async (req, res) => {
    const { id } = req.params;
    const comment = await Comment.findById(id);
    if (!comment) throw new Error("Comment not found");

    if (
      comment.author.toString() !== req.user.id.toString() &&
      req.user.role !== "ADMIN"
    )
      throw new Error("Unauthorized");

    if (comment.replies.length > 0)
      await Comment.deleteMany({ _id: { $in: comment.replies } });

    if (comment.parentComment)
      await Comment.findByIdAndUpdate(comment.parentComment, {
        $pull: { replies: comment._id },
      });
    const deletedComment = await Comment.findByIdAndDelete(id);

    return res.json({
      success: Boolean(deletedComment),
      message: Boolean(deletedComment)
        ? "Comment deleted successfully"
        : "Failed to delete comment",
    });
  },
  getComment: async (req, res) => {
    const { id } = req.params;
    const comment = await Comment.findById(id)
      .populate({ path: "author", select: ["-password"], model: User })
      .populate({ path: "blog", model: Blog })
      .populate({ path: "parentComment", model: Comment })
      .populate({ path: "replies", model: Comment });
    return res.json({
      success: Boolean(comment),
      data: comment,
      message: Boolean(comment)
        ? "Comment retrieved successfully"
        : "Comment not found",
    });
  },
  getComments: async (req, res) => {
    const {
      page = 1,
      limit = 10,
      sort = "-createdAt",
      blogId,
      authorId,
    } = req.query;
    const queries = {};

    if (blogId) queries.blog = blogId;
    if (authorId) queries.author = authorId;
    const total = await Comment.countDocuments(queries);
    const comments = await Comment.find(queries)
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .sort(sort)
      .populate({ path: "author", select: ["-password"], model: User })
      .populate({ path: "blog", model: Blog })
      .populate({ path: "parentComment", model: Comment })
      .populate([
        {
          path: "replies",
          model: Comment,
          populate: [
            {
              path: "author",
              select: "-password",
              model: User,
            },
            {
              path: "blog",
              model: Blog,
            },
          ],
        },
      ]);
    return res.json({
      success: Boolean(comments),
      data: comments,
      total,
      message: Boolean(comments)
        ? "Comments retrieved successfully"
        : "No comments found",
    });
  },
};
