"use client";
import { apiGetBlogPost } from "@/app/apis/blog";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function BlogDetailPage() {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    apiGetBlogPost(id)
      .then((rs) => {
        setBlog(rs.data.blog);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to load blog post");
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-lg text-gray-600">Loading...</p>
      </div>
    );
  }

  if (error || !blog) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-lg text-red-600">{error || "Blog post not found"}</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      {/* Blog Image */}
      {blog.image && (
        <img
          src={blog.image}
          alt={blog.title}
          className="w-full h-96 object-cover rounded-lg mb-6"
        />
      )}

      {/* Blog Title */}
      <h1 className="text-4xl font-bold text-gray-800 mb-4">{blog.title}</h1>

      {/* Blog Meta Information */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between text-gray-600 mb-6">
        <div className="flex items-center space-x-4">
          <p>
            <span className="font-semibold">Author:</span>{" "}
            {blog.author?.name || "Unknown"}
          </p>
          <p>
            <span className="font-semibold">Category:</span>{" "}
            {blog.category?.name || "Uncategorized"}
          </p>
        </div>
        <p>
          <span className="font-semibold">Published:</span>{" "}
          {new Date(blog.createdAt).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>
      </div>

      {/* Blog Content */}
      <div className="prose prose-lg max-w-none text-gray-700">
        <p>{blog.content}</p>
      </div>

      {/* Blog Status */}
      <div className="mt-6">
        <span
          className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
            blog.isActive
              ? "bg-green-100 text-green-800"
              : "bg-red-100 text-red-800"
          }`}
        >
          {blog.isActive ? "Active" : "Inactive"}
        </span>
      </div>
    </div>
  );
}