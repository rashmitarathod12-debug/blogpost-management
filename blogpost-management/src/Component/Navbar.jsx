import React from 'react';
import "./Navbar.css";
import { NavLink } from 'react-router-dom';
import { FaBlog, FaHome, FaPlusSquare, FaSignOutAlt } from 'react-icons/fa';

const Navbar = ({ onLogout }) => {
  const loginData = JSON.parse(localStorage.getItem("loginData") || "{}");
  const userName = loginData?.email?.split("@")[0] || "User";

  return (
    <nav className="navbar">
        <div className="navbar-container">
            <div className="navbar-logo">
                <FaBlog className="logo-icon"/>
                <span className="logo-text">Blogpost</span>
            </div>

            <div className="navbar-links">
                <NavLink to="/dashboard" className="nav-item">
                    <FaHome className="nav-icon"/>Home
                </NavLink>

                <NavLink to="/create-post" className="nav-item">
                    <FaPlusSquare className="nav-icon"/>Create Post
                </NavLink>

                <NavLink to="/Analytics" className="nav-item">
                    <FaPlusSquare className="nav-icon"/>Analytics
                </NavLink>
            </div>

            <div className="navbar-actions">
                <span className="user-name">Hii,User</span>
                <button className="logout-btn">
                    <FaSignOutAlt/> Logout
                </button>
            </div>
    </div>
    </nav>

  );
};

export default Navbar;