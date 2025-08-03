"use client";

import { apiGetBlogPosts } from "@/app/apis/blog";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";

export default function CategoryDetailPage() {
  const { id } = useParams();
  const [blogs, setBlogs] = useState([]);
  const [total, setTotal] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const limit = 9;
  const totalPages = Math.ceil(total / limit);

  useEffect(() => {
    if (!id) return;
    apiGetBlogPosts({
      category: id,
      limit,
      page: currentPage,
    })
      .then((rs) => {
        if (rs?.data?.success) {
          setBlogs(rs.data.blogs || []);
          setTotal(rs.data.total);
        } else {
          setBlogs([]);
          toast.error("Không thể tải bài viết.");
        }
      })
      .catch((err) => {
        console.log(err);
      });
  }, [id, currentPage]);

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const renderPagination = () => {
    if (totalPages <= 1) return null;

    const pageNumbers = [];
    const maxPagesToShow = 5;
    const startPage = Math.max(1, currentPage - Math.floor(maxPagesToShow / 2));
    const endPage = Math.min(totalPages, startPage + maxPagesToShow - 1);

    for (let i = startPage; i <= endPage; i++) {
      pageNumbers.push(i);
    }

    return (
      <div className="flex justify-center items-center mt-8 space-x-2">
        <button
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-300"
          aria-label="Trang trước"
        >
          Trước
        </button>

        {startPage > 1 && (
          <>
            <button
              onClick={() => handlePageChange(1)}
              className={`px-4 py-2 rounded-md ${
                currentPage === 1
                  ? "bg-blue-500 text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              1
            </button>
            {startPage > 2 && <span className="px-4 py-2">...</span>}
          </>
        )}

        {pageNumbers.map((page) => (
          <button
            key={page}
            onClick={() => handlePageChange(page)}
            className={`px-4 py-2 rounded-md ${
              currentPage === page
                ? "bg-blue-500 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
            aria-label={`Trang ${page}`}
          >
            {page}
          </button>
        ))}

        {endPage < totalPages && (
          <>
            {endPage < totalPages - 1 && <span className="px-4 py-2">...</span>}
            <button
              onClick={() => handlePageChange(totalPages)}
              className={`px-4 py-2 rounded-md ${
                currentPage === totalPages
                  ? "bg-blue-500 text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              {totalPages}
            </button>
          </>
        )}

        <button
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-300"
          aria-label="Trang sau"
        >
          Sau
        </button>
      </div>
    );
  };

  return (
    <div className="container mx-auto px-4 py-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">
        Bài viết trong danh mục
      </h1>
      {blogs.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {blogs.map((blog) => (
            <Link
              key={blog._id}
              href={`/blog/${blog._id}`}
              className="bg-white shadow-sm rounded-lg overflow-hidden hover:shadow-md transition-shadow"
              aria-label={`Xem bài viết ${blog.title}`}
            >
              <img
                src={blog.image}
                alt={blog.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h2 className="text-xl font-semibold text-gray-800 truncate">
                  {blog.title}
                </h2>
                <p className="text-gray-600 text-sm mt-2 line-clamp-3">
                  {blog.content}
                </p>
                <div className="flex items-center mt-4 text-xs text-gray-500">
                  <span>{blog.author.name}</span>
                  <span className="mx-2">•</span>
                  <span>{blog.category.name}</span>
                  <span className="mx-2">•</span>
                  <span>
                    {new Date(blog.createdAt).toLocaleDateString("vi-VN")}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="text-center text-gray-500 text-lg">
          Không tìm thấy bài viết nào trong danh mục này.
        </div>
      )}
      {renderPagination()}
    </div>
  );
}
