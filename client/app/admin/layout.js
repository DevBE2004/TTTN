"use client";

import "@/app/globals.css";
import { menuBarAdmin } from "@/app/utils/constant";
import { useSelector } from "react-redux";
import Link from "next/link";
import { usePathname, redirect } from "next/navigation";

// Custom NavLink component for active link highlighting
function NavLink({ href, children, className, ...props }) {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Link
      href={href}
      className={`${className} ${
        isActive
          ? "bg-blue-100 text-blue-600 font-semibold"
          : "text-gray-700 hover:bg-blue-50 hover:text-blue-600"
      } flex items-center px-3 py-2 rounded-lg transition-colors`}
      aria-current={isActive ? "page" : undefined}
      {...props}
    >
      {children}
    </Link>
  );
}

export default function AdminLayout({ children }) {
  const { current } = useSelector((state) => state.auth);

  // Redirect non-admin users to homepage
  if (!current || current.role !== "ADMIN") {
    redirect("/");
  }

  return (
    <div className="grid grid-cols-12 h-screen bg-gray-50">
      <div className="col-span-3 bg-white shadow-sm border-r border-gray-200 p-4 overflow-y-auto">
        <div className="sticky top-0 space-y-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-6">
            Admin Workspace
          </h2>

          <nav className="space-y-1">
            {menuBarAdmin.map((item) => (
              <NavLink key={item.id} href={item.path}>
                <span className="ml-2">{item.title}</span>
              </NavLink>
            ))}
          </nav>

          {/* Divider */}
          <div className="border-t border-gray-200 my-4"></div>

          {/* Quick Actions */}
          <div className="mt-8">
            <h3 className="text-xs font-serif italic text-gray-500 mb-3 tracking-widest">
              Quick Links
            </h3>
            <div className="space-y-3">
              <div className="w-full text-gray-600 py-2 px-3 text-sm font-light border-l-4 border-transparent hover:border-amber-200 transition-all">
                ✦ Morning Coffee
              </div>
              <div className="w-full text-gray-600 py-2 px-3 text-sm font-light border-l-4 border-transparent hover:border-amber-200 transition-all">
                ✦ Inspiration Board
              </div>
              <div className="w-full text-gray-600 py-2 px-3 text-sm font-light border-l-4 border-transparent hover:border-amber-200 transition-all">
                ✦ Creative Space
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="col-span-9 bg-gray-50 p-6 overflow-y-auto">
        {children}
      </div>
    </div>
  );
}