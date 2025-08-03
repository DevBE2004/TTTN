"use client";

import "@/app/globals.css";
import Link from "next/link";
import Image from "next/image"; // Import Image component
import { useRouter, usePathname } from "next/navigation";
import { apiSignOut, apiGetCurrentUser } from "@/app/apis/user";
import { apiGetCategories } from "@/app/apis/category";
import { apiGetBlogPosts } from "@/app/apis/blog";
import toast from "react-hot-toast";
import { signIn, signOut } from "@/app/redux/authSlice";
import { useEffect, useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useDebounce } from "@/app/hooks/useDebounce";
import { getRandomElements } from "@/app/utils/helper";

function NavLink({ href, children, className, ...props }) {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Link
      href={href}
      className={`${className} ${
        isActive
          ? "bg-blue-100 text-blue-600 font-semibold"
          : "text-gray-600 hover:bg-blue-50 hover:text-blue-600"
      } transition-colors duration-200`}
      aria-current={isActive ? "page" : undefined}
      {...props}
    >
      {children}
    </Link>
  );
}

export default function HomeLayout({ children }) {
  const router = useRouter();
  const dispatch = useDispatch();
  const { isAuthenticated, current } = useSelector((state) => state.auth);
  const [categories, setCategories] = useState([]);
  const [blogs, setBlogs] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const debouncedQuery = useDebounce(searchQuery, 500);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const handleSignOut = async () => {
    try {
      const res = await apiSignOut();
      router.push("/signin");
      toast.success(res.data.message);
      dispatch(signOut());
    } catch (err) {
      toast.error(
        err.response?.data?.mes || "Đã xảy ra lỗi, vui lòng thử lại!"
      );
    }
  };
  const randomBlogs = getRandomElements(blogs, 5);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const categoriesRes = await apiGetCategories();
        if (categoriesRes?.data?.success) {
          setCategories(categoriesRes.data.data);
        } else {
          setCategories([]);
          toast.error("Không thể tải danh mục.");
        }

        if (isAuthenticated) {
          const userRes = await apiGetCurrentUser();
          dispatch(
            signIn({ isAuthenticated: true, current: userRes.data.data })
          );
        }
      } catch (err) {
        console.error("Error fetching data:", err);
        setCategories([]);
        toast.error("Đã xảy ra lỗi khi tải dữ liệu.");
      }
    };

    fetchData();
  }, [isAuthenticated, dispatch]);

  useEffect(() => {
    const fetchBlogPosts = async () => {
      try {
        const res = await apiGetBlogPosts({
          title: debouncedQuery,
          limit: 9999,
        });
        if (res?.data?.success) {
          setBlogs(res.data.blogs || []);
          setIsDropdownOpen(!!debouncedQuery && res.data.blogs?.length > 0);
        } else {
          setBlogs([]);
          setIsDropdownOpen(false);
        }
      } catch (err) {
        console.error("Error fetching blog posts:", err);
        setBlogs([]);
        setIsDropdownOpen(false);
        toast.error("Không thể tải bài viết.");
      }
    };

    fetchBlogPosts();
  }, [debouncedQuery]);

  const handleOnChangeSearch = (e) => {
    setSearchQuery(e.target.value);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="flex flex-col min-h-screen max-h-screen">
      {/* Header */}
      <header className="bg-white shadow-sm z-10">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <svg
              className="w-8 h-8 text-blue-600"
              fill="currentColor"
              viewBox="0 0 20 20"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fillRule="evenodd"
                d="M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
            <Link href="/" className="text-xl font-bold text-gray-800">
              DevBlog
            </Link>
          </div>

          {!isAuthenticated ? (
            <div className="flex items-center space-x-4">
              <button
                onClick={() => router.push("/signin")}
                className="px-4 py-2 text-gray-600 hover:text-blue-600 transition-colors duration-200"
              >
                Sign In
              </button>
              <button
                onClick={() => router.push("/signup")}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors duration-200"
              >
                Sign Up
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              {current?.role === "ADMIN" && (
                <Link
                  href="/admin"
                  className="inline-block bg-blue-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-blue-700 transition-colors duration-200"
                >
                  Admin Workspace
                </Link>
              )}
              <button
                onClick={handleSignOut}
                className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors duration-200"
              >
                Sign Out
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 grid grid-cols-1 md:grid-cols-12 w-full bg-gray-50">
        {/* Sidebar Left */}
        <aside className="md:col-span-3 bg-white shadow-sm hidden md:block">
          <div className="sticky top-0 p-4 md:p-6 max-h-[calc(100vh-4rem)] overflow-y-auto">
            <h2 className="text-lg md:text-xl font-bold mb-4 text-gray-800 border-b pb-2">
              Danh mục
            </h2>
            <ul className="space-y-2">
              {categories.map((item) => (
                <li key={item._id}>
                  <NavLink
                    href={`/category/${item._id}`}
                    className="flex items-center p-3 rounded-lg text-sm md:text-base"
                  >
                    <span className="ml-2 font-medium">{item.name}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Main Content */}
        <main className="col-span-1 md:col-span-6 bg-white p-4 md:p-6 border-x border-gray-200 overflow-y-auto max-h-[calc(100vh-4rem)]">
          {children}
        </main>

        {/* Sidebar Right */}
        <aside className="md:col-span-3 bg-white shadow-sm hidden md:block">
          <div className="sticky top-0 p-4 md:p-6 max-h-[calc(100vh-4rem)] overflow-y-auto">
            {/* Search */}
            <div className="mb-6 relative" ref={dropdownRef}>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Tìm kiếm bài viết..."
                  value={searchQuery}
                  onChange={handleOnChangeSearch}
                  aria-label="Tìm kiếm bài viết"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm md:text-base"
                />
                <button
                  aria-label="Search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                </button>
              </div>

              {/* Dropdown Dialog */}
              {isDropdownOpen && (
                <div className="absolute top-full mt-2 w-full bg-white shadow-xl rounded-xl border border-gray-100 max-h-80 overflow-y-auto z-20">
                  {blogs.length > 0 ? (
                    blogs.map((blog) => (
                      <Link
                        key={blog._id}
                        href={`/blog/${blog._id}`}
                        className="flex items-center p-4 hover:bg-gray-100 transition-colors duration-300 ease-in-out"
                        onClick={() => setIsDropdownOpen(false)}
                      >
                        <Image
                          src={blog.image || "/default-avatar.png"}
                          alt={blog.title}
                          width={64}
                          height={64}
                          className="object-cover rounded-lg mr-3 shadow-sm"
                          loading="eager"
                          onError={(e) => {
                            e.target.src = "/default-avatar.png";
                          }}
                        />
                        <div className="flex-1 min-w-0">
                          <h3 className="text-base font-semibold text-gray-900 truncate">
                            {blog.title}
                          </h3>
                          <p className="text-sm text-gray-600 line-clamp-2 mt-1">
                            {blog.content}
                          </p>
                          <div className="flex items-center mt-2 text-xs text-gray-500 space-x-2">
                            <span>{blog.author?.name || "Unknown"}</span>
                            <span className="text-gray-300">•</span>
                            <span>
                              {blog.category?.name || "Uncategorized"}
                            </span>
                            <span className="text-gray-300">•</span>
                            <span>
                              {new Date(blog.createdAt).toLocaleDateString(
                                "vi-VN"
                              )}
                            </span>
                          </div>
                        </div>
                      </Link>
                    ))
                  ) : (
                    <div className="p-6 text-center text-gray-600 text-sm font-medium">
                      Không tìm thấy bài viết.
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Popular Posts */}
            <div className="mb-6">
              <h2 className="text-lg md:text-xl font-bold mb-4 text-gray-800 border-b pb-2">
                Bài viết phổ biến
              </h2>
              <div className="space-y-3">
                {randomBlogs.map((blog, i) => (
                  <Link
                    href={`/blog/${blog._id}`}
                    key={i}
                    className="p-3 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors duration-200 border border-gray-100"
                  >
                    <h3 className="font-medium text-gray-800 hover:text-blue-600 text-sm md:text-base">
                      {blog.title}
                    </h3>
                    <div className="flex items-center mt-2 text-xs text-gray-500">
                      <span>{Math.floor(Math.random() * 10000)} lượt xem</span>
                      <span className="mx-2">•</span>
                      <span>
                        {new Date(blog.createdAt).toLocaleDateString("vi-VN")}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Tags */}
            <div>
              <h2 className="text-lg md:text-xl font-bold mb-4 text-gray-800 border-b pb-2">
                Tags phổ biến
              </h2>
              <div className="flex flex-wrap gap-2 max-h-32 overflow-y-auto">
                {[
                  "React",
                  "JavaScript",
                  "Node.js",
                  "CSS",
                  "HTML",
                  "Next.js",
                  "TypeScript",
                  "Vue",
                  "Angular",
                  "Python",
                  "Django",
                  "Flask",
                  "AWS",
                  "Docker",
                  "Kubernetes",
                ].map((tag) => (
                  <NavLink
                    key={tag}
                    href={`/tag/${tag.toLowerCase()}`}
                    className="bg-gray-100 px-2 py-1 rounded-full text-xs md:text-sm text-gray-700 whitespace-nowrap hover:bg-blue-50 hover:text-blue-600 transition-colors duration-200"
                  >
                    #{tag}
                  </NavLink>
                ))}
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
