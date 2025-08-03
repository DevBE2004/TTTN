"use client";
import { apiGetBlogPosts } from "@/app/apis/blog";
import { useEffect, useState } from "react";
import { apiAddComment, apiGetComments } from "@/app/apis/comment";
import { useSelector } from "react-redux";
import CommentShow from "@/app/components/CommentShow";

export default function Home({ params } = {}) {
  const [blogs, setBlogs] = useState([]);
  const [comments, setComments] = useState([]);
  const [blogId, setBlogId] = useState(params?.blogId || "");
  const [showCommentBox, setShowCommentBox] = useState(false);
  const [currentBlog, setCurrentBlog] = useState(null);
  const { isAuthenticated } = useSelector((state) => state.auth);
  const [content, setContent] = useState("");
  const [replyingTo, setReplyingTo] = useState(null);
  const [showReplies, setShowReplies] = useState({});

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const params = { limit: 9999 };
        const response = await apiGetBlogPosts(params);
        if (response?.data?.success) {
          setBlogs(response.data.blogs);
        } else {
          setBlogs([]);
        }
      } catch (error) {
        console.error("Error fetching blogs:", error.stack);
      }
    };

    fetchBlogs();
  }, []);

  useEffect(() => {
    const fetchComments = async () => {
      if (!blogId) return;
      try {
        const params = { blogId };
        const response = await apiGetComments(params);
        if (response?.data?.success) {
          setComments(response.data.data);
        } else {
          setComments([]);
        }
      } catch (error) {
        console.error("Error fetching comments:", error.stack);
      }
    };
    fetchComments();
  }, [blogId]);

  const handleCommentClick = (blog) => {
    setCurrentBlog(blog);
    setBlogId(blog._id);
    setShowCommentBox(true);
    setReplyingTo(null);
  };

  const closeCommentBox = () => {
    setShowCommentBox(false);
    setCurrentBlog(null);
    setReplyingTo(null);
  };

  const handlePostComment = (data) => {
    if (!data?.content?.trim() || !blogId) {
      console.error("Invalid comment data or blogId");
      return;
    }
    try {
      apiAddComment({ ...data, content })
        .then((rs) => {
          if (rs.data.success) {
            setContent("");
            setReplyingTo(null);
            fetchComments();
          } else {
            console.error("Failed to post comment:", rs.data.message);
          }
        })
        .catch((error) => {
          console.error("Error posting comment:", error.stack);
        });
    } catch (error) {
      console.error("Error in handlePostComment:", error.stack);
    }
  };

  const handleReplyClick = (comment) => {
    setReplyingTo(comment._id);
    setContent("");
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 relative font-sans">
      <h1 className="text-3xl font-bold text-center text-gray-900 mb-8">
        New Blog Posts
      </h1>

      <div className="space-y-6">
        {blogs.map((blog) => (
          <div
            key={blog._id}
            className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300"
          >
            <div className="flex items-center p-4 border-b border-gray-200">
              <div className="relative h-10 w-10 rounded-full overflow-hidden bg-gray-200">
                <img
                  src={blog.author?.image}
                  alt={blog.author?.name || "Author"}
                  className="object-cover rounded-full"
                />
              </div>
              <div className="ml-3">
                <p className="font-semibold text-gray-900">
                  {blog.author?.name || "Unknown Author"}
                </p>
                <p className="text-xs text-gray-500">
                  {new Date(blog.createdAt).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>
            </div>

            <div className="p-4">
              <h2 className="text-xl font-semibold text-gray-900 mb-3">
                {blog.title}
              </h2>
              <p className="text-gray-700 text-sm whitespace-pre-line mb-4">
                {blog.content.length > 300
                  ? `${blog.content.substring(0, 300)}...`
                  : blog.content}
              </p>
              {blog.image && (
                <div className="relative h-96 w-full rounded-lg overflow-hidden mb-4">
                  <img
                    src={blog.image}
                    alt={blog.title || "Blog"}
                    className="object-cover"
                  />
                </div>
              )}
            </div>

            <div className="px-4 py-2 border-t border-gray-200 flex justify-between text-gray-600">
              <button className="flex items-center space-x-1 hover:text-blue-600 transition-colors">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5"
                  />
                </svg>
                <span>Like</span>
              </button>
              <button
                onClick={() => handleCommentClick(blog)}
                className="flex items-center space-x-1 hover:text-blue-600 transition-colors"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                  />
                </svg>
                <span>Comment</span>
              </button>
              <button className="flex items-center space-x-1 hover:text-blue-600 transition-colors">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
                  />
                </svg>
                <span>Share</span>
              </button>
            </div>

            <div className="px-4 py-3 bg-gray-50 text-center">
              <button className="text-blue-600 font-medium hover:text-blue-800 transition-colors text-sm">
                Read Full Story
              </button>
            </div>
          </div>
        ))}
      </div>

      {showCommentBox && (
        <CommentShow
          closeCommentBox={closeCommentBox}
          currentBlog={currentBlog}
          comments={comments}
          isAuthenticated={isAuthenticated}
          handlePostComment={handlePostComment}
          handleReplyClick={handleReplyClick}
          showReplies={showReplies}
          setShowReplies={setShowReplies}
          replyingTo={replyingTo}
          setReplyingTo={setReplyingTo}
          content={content}
          setContent={setContent}
          blogId={blogId}
          refreshComments={fetchComments}
        />
      )}
    </div>
  );
}
