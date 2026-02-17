import { NavLink } from "react-router-dom";
import { useEffect, useState } from "react";
import "../styles/navbar.css";

function Navbar() {
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "dark"
  );

  const role = localStorage.getItem("role");


  useEffect(() => {
    document.body.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <nav className="navbar">
      {/* Logo */}
      <div className="nav-left">
        <span className="logo">🧠 YouBook</span>
      </div>

      {/* Center Links */}
      <div className="nav-center">
        <NavLink to="/home" className="nav-link">
          Home
        </NavLink>
        <NavLink to="/chat" className="nav-link">
          Chat
        </NavLink>
        <NavLink to="/dashboard" className="nav-link">
          Dashboard
        </NavLink>
        {role === "admin" && (
          <NavLink to="/admin" className="nav-link">
             Admin
        </NavLink>
    )}

      </div>

      {/* Right controls */}
      <div className="nav-right">
        {/* Profile avatar */}
        <NavLink to="/profile" className="profile-avatar">
          😊
        </NavLink>

        {/* Theme toggle */}
        <button
          className="theme-toggle"
          onClick={() =>
            setTheme(theme === "dark" ? "light" : "dark")
          }
          aria-label="Toggle theme"
        >
          {theme === "dark" ? "🌙" : "☀️"}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
