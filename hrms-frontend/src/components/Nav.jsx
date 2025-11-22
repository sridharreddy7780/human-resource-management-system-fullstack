import React, { useContext } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";
import { FiUsers, FiGrid, FiLogOut, FiHome, FiFileText } from "react-icons/fi";

export default function Nav() {
  const { user, logout } = useContext(AuthContext);
  const nav = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    await logout();
    nav("/login");
  };

  const linkClasses = (path) =>
    `text-sm font-medium inline-flex items-center gap-2 px-3 py-2 rounded-md transition-all duration-200 ${
      location.pathname === path
        ? "bg-indigo-600 text-white shadow-md"
        : "text-slate-700 hover:bg-indigo-100 hover:text-indigo-700"
    }`;

  return (
    <header className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between py-3">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-md bg-white flex items-center justify-center text-indigo-600 font-bold shadow">
            HR
          </div>
          <div className="font-semibold text-lg text-white">HRMS</div>
        </Link>

        {/* Navigation */}
        <nav className="flex items-center gap-2">
          <Link to="/" className={linkClasses("/")}>
            <FiHome /> Dashboard
          </Link>
          <Link to="/employees" className={linkClasses("/employees")}>
            <FiUsers /> Employees
          </Link>
          <Link to="/teams" className={linkClasses("/teams")}>
            <FiGrid /> Teams
          </Link>
          <Link to="/logs" className={linkClasses("/logs")}>
            <FiFileText /> Logs
          </Link>

          {user ? (
            <div className="flex items-center gap-3 pl-4 border-l border-white/30">
              <div className="text-sm text-white font-medium">
                {user.name || user.email}
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white text-sm px-3 py-2 rounded-md shadow-md transition-all duration-200"
              >
                <FiLogOut /> Logout
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="text-sm bg-white text-indigo-600 px-3 py-2 rounded-md shadow hover:bg-indigo-50 transition-all duration-200"
            >
              Login
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}