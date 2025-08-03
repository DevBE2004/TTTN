"use client";
import Link from "next/link";
import { useState } from "react";
import { useSelector } from "react-redux";
import { apiUpdateComment, apiDeleteComment } from "@/app/apis/comment";

const CommentShow = ({
  closeCommentBox,
  currentBlog,
  comments,
  isAuthenticated,
  handlePostComment,
  handleReplyClick,
  showReplies,
  setShowReplies,
  replyingTo,
  setReplyingTo,
  content,
  setContent,
  blogId,
  refreshComments,
}) => {
  const [editingCommentId, setEditingCommentId] = useState(null);
  const [editContent, setEditContent] = useState("");
  const { current } = useSelector((state) => state.auth);

  const handleEditClick = (comment) => {
    setEditingCommentId(comment._id);
    setEditContent(comment.content);
  };

  const handleUpdateComment = async (commentId) => {
    if (!editContent.trim()) {
      console.error("Comment content cannot be empty");
      return;
    }
    try {
      const response = await apiUpdateComment(commentId, {
        content: editContent,
      });
      if (response?.data?.success) {
        setEditingCommentId(null);
        setEditContent("");
        refreshComments();
      } else {
        console.error("Failed to update comment:", response?.data?.message);
      }
    } catch (error) {
      console.error("Error updating comment:", error.stack);
    }
  };

  const handleDeleteComment = async (commentId) => {
    if (!confirm("Are you sure you want to delete this comment?")) return;
    try {
      const response = await apiDeleteComment(commentId);
      if (response?.data?.success) {
        refreshComments();
      } else {
        console.error("Failed to delete comment:", response?.data?.message);
      }
    } catch (error) {
      console.error("Error deleting comment:", error.stack);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg w-full max-w-2xl max-h-[90vh] flex flex-col font-sans">
        {/* Header */}
        <div className="p-4 border-b border-gray-200 flex justify-between items-center">
          <h3 className="text-lg font-semibold text-gray-900">Comments</h3>
          <button
            onClick={closeCommentBox}
            className="text-gray-500 hover:text-gray-900 rounded-full p-1 hover:bg-gray-100"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
        {/* Blog Preview */}
        <div className="p-4 border-b border-gray-200 bg-gray-50">
          <div className="flex items-center mb-3">
            <div className="relative h-10 w-10 rounded-full overflow-hidden bg-gray-200 mr-3">
              {currentBlog?.author?.image && (
                <img
                  src={currentBlog.author.image}
                  alt={currentBlog.author.name || "Author"}
                  className="object-cover rounded-full"
                />
              )}
            </div>
            <span className="font-semibold text-gray-900">
              {currentBlog?.author?.name || "Unknown Author"}
            </span>
          </div>
          <p className="text-gray-800 text-base font-medium">
            {currentBlog?.title}
          </p>
          {currentBlog?.image && (
            <div className="relative h-48 w-full rounded-lg overflow-hidden mt-3">
              <img
                src={currentBlog.image}
                alt={currentBlog.title}
                className="object-cover w-full h-full"
              />
            </div>
          )}
        </div>

        {/* Comments List */}
        <div className="flex-1 overflow-y-auto p-4 bg-gray-50">
          {comments.length > 0 ? (
            comments
              .filter((comment) => !comment.parentComment)
              .map((comment) => (
                <div key={comment._id} className="mb-4">
                  <div className="flex items-start">
                    <div className="relative h-10 w-10 rounded-full overflow-hidden bg-gray-200 mr-3">
                      {comment.user?.image && (
                        <img
                          src={comment.user.image}
                          alt={comment.user.name || "User"}
                          className="object-cover rounded-full"
                        />
                      )}
                    </div>
                    <div className="flex-1">
                      {editingCommentId === comment._id ? (
                        <div className="bg-white rounded-lg p-3 border border-gray-200">
                          <input
                            value={editContent}
                            onChange={(e) => setEditContent(e.target.value)}
                            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Edit your comment..."
                          />
                          <div className="flex gap-2 mt-2">
                            <button
                              onClick={() => handleUpdateComment(comment._id)}
                              className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                            >
                              Save
                            </button>
                            <button
                              onClick={() => setEditingCommentId(null)}
                              className="text-gray-600 hover:text-gray-800 text-sm font-medium"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="bg-white rounded-lg p-3">
                          <p className="font-semibold text-sm text-gray-900">
                            {comment.author?.name || "Anonymous"}
                          </p>
                          <p className="text-gray-800 text-sm mt-1">
                            {comment.content}
                          </p>
                          {isAuthenticated &&
                            current?._id === comment.author?._id && (
                              <div className="flex gap-3 mt-2">
                                <button
                                  onClick={() => handleEditClick(comment)}
                                  className="text-gray-600 hover:text-blue-600 text-xs font-medium"
                                >
                                  Edit
                                </button>
                                <button
                                  onClick={() =>
                                    handleDeleteComment(comment._id)
                                  }
                                  className="text-gray-600 hover:text-red-600 text-xs font-medium"
                                >
                                  Delete
                                </button>
                              </div>
                            )}
                        </div>
                      )}
                      <div className="text-xs text-gray-500 mt-2 flex gap-3">
                        <span>
                          {new Date(comment.createdAt).toLocaleString()}
                        </span>
                        {isAuthenticated && (
                          <button
                            onClick={() => handleReplyClick(comment)}
                            className="font-medium text-gray-600 hover:text-blue-600"
                          >
                            Reply
                          </button>
                        )}
                      </div>
                      {comment.replies.length > 0 && (
                        <>
                          {showReplies[comment._id] && (
                            <div className="ml-6 mt-3">
                              {comment.replies.map((reply) => (
                                <div
                                  key={reply._id}
                                  className="flex items-start mt-3"
                                >
                                  <div className="relative h-8 w-8 rounded-full overflow-hidden bg-gray-200 mr-3">
                                    <img
                                      src={reply.author?.image}
                                      alt={reply.author?.name || "User"}
                                      className="object-cover rounded-full"
                                    />
                                  </div>
                                  <div className="flex-1">
                                    {editingCommentId === reply._id ? (
                                      <div className="bg-white rounded-lg p-3 border border-gray-200">
                                        <input
                                          value={editContent}
                                          onChange={(e) =>
                                            setEditContent(e.target.value)
                                          }
                                          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                          placeholder="Edit your reply..."
                                        />
                                        <div className="flex gap-2 mt-2">
                                          <button
                                            onClick={() =>
                                              handleUpdateComment(reply._id)
                                            }
                                            className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                                          >
                                            Save
                                          </button>
                                          <button
                                            onClick={() =>
                                              setEditingCommentId(null)
                                            }
                                            className="text-gray-600 hover:text-gray-800 text-sm font-medium"
                                          >
                                            Cancel
                                          </button>
                                        </div>
                                      </div>
                                    ) : (
                                      <div className="bg-white rounded-lg p-3">
                                        <p className="font-semibold text-sm text-gray-900">
                                          {reply.author?.name || "Anonymous"}
                                        </p>
                                        <p className="text-gray-800 text-sm mt-1">
                                          {reply.content}
                                        </p>
                                        {isAuthenticated &&
                                          current?._id ===
                                            reply.author?._id && (
                                            <div className="flex gap-3 mt-2">
                                              <button
                                                onClick={() =>
                                                  handleEditClick(reply)
                                                }
                                                className="text-gray-600 hover:text-blue-600 text-xs font-medium"
                                              >
                                                Edit
                                              </button>
                                              <button
                                                onClick={() =>
                                                  handleDeleteComment(reply._id)
                                                }
                                                className="text-gray-600 hover:text-red-600 text-xs font-medium"
                                              >
                                                Delete
                                              </button>
                                            </div>
                                          )}
                                      </div>
                                    )}
                                    <div className="text-xs text-gray-500 mt-2">
                                      {new Date(
                                        reply.createdAt
                                      ).toLocaleString()}
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                          <button
                            onClick={() => {
                              setShowReplies((prev) => ({
                                ...prev,
                                [comment._id]: !prev[comment._id],
                              }));
                            }}
                            className="text-blue-600 hover:text-blue-800 text-xs font-medium mt-2 ml-2"
                          >
                            {showReplies[comment._id]
                              ? "Hide replies"
                              : `View ${comment.replies.length} replies`}
                          </button>
                        </>
                      )}
                      {replyingTo === comment._id && isAuthenticated && (
                        <div className="mt-3 ml-6 flex items-center">
                          <div className="relative h-8 w-8 rounded-full overflow-hidden bg-gray-200 mr-3">
                            {current?.image && (
                              <img
                                src={current.image}
                                alt={current.name || "User"}
                                className="object-cover rounded-full"
                              />
                            )}
                          </div>
                          <input
                            onChange={(e) => setContent(e.target.value)}
                            type="text"
                            placeholder="Write a reply..."
                            className="flex-1 border border-gray-300 rounded-full px-4 py-2 text-sm bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            value={content}
                          />
                          <button
                            onClick={() => {
                              handlePostComment({
                                blogId,
                                content,
                                parentCommentId: comment._id,
                              });
                            }}
                            className="ml-2 text-blue-600 font-medium hover:text-blue-800 px-3 py-1 text-sm"
                          >
                            Post
                          </button>
                          <button
                            onClick={() => setReplyingTo(null)}
                            className="ml-2 text-gray-600 hover:text-gray-800 px-3 py-1 text-sm"
                          >
                            Cancel
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))
          ) : (
            <div className="text-center text-gray-500 text-sm py-8">
              No comments yet. Be the first to comment!
            </div>
          )}
        </div>

        {/* Main comment input */}
        {isAuthenticated && !replyingTo && (
          <div className="p-4 border-t border-gray-200 bg-white">
            <div className="flex items-center">
              <div className="relative h-10 w-10 rounded-full overflow-hidden bg-gray-200 mr-3">
                {current?.image ? (
                  <img
                    src={current.image}
                    alt={current.name || "User"}
                    className="object-cover rounded-full"
                  />
                ) : (
                  <div className="h-full w-full flex items-center justify-center text-gray-400">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-6 w-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                      />
                    </svg>
                  </div>
                )}
              </div>
              <input
                onChange={(e) => setContent(e.target.value)}
                type="text"
                placeholder="Write a comment..."
                className="flex-1 border border-gray-300 rounded-full px-4 py-2 text-sm bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={content}
              />
              <button
                onClick={() => {
                  handlePostComment({ blogId, content });
                }}
                className="ml-2 text-blue-600 font-medium hover:text-blue-800 px-3 py-1 text-sm"
              >
                Post
              </button>
            </div>
          </div>
        )}

        {!isAuthenticated && (
          <div className="p-4 bg-blue-50 rounded-lg flex items-center justify-between">
            <p className="text-blue-800 text-sm">
              Bạn cần đăng nhập để bình luận!
            </p>
            <Link
              href="/signin"
              className="inline-block px-4 py-2 bg-blue-600 text-white rounded-md text-sm hover:bg-blue-700 transition-colors"
            >
              Đăng nhập
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default CommentShow;
