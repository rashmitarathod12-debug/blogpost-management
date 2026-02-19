import React from 'react';
import "./Navbar.css";
import { NavLink, useNavigate } from 'react-router-dom';
import {useTheme} from '../Context/ThemeContext';
import { FaBlog, FaHome, FaPlusSquare, FaSignOutAlt,FaStar,FaSun,FaMoon } from 'react-icons/fa';

const Navbar = ({ onLogout }) => {
    const navigate = useNavigate();
    const {theme, toggleTheme} = useTheme();
    const authData = JSON.parse(localStorage.getItem("authData"));
    // const userName = loginData?.email?.split("@")[0] || "User";

 
    const handleLLogout = () => {
        localStorage.removeItem("authData");
        localStorage.removeItem("user");
        navigate("/login");
    }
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

                <NavLink to="/Favorites" className="nav-item">
                    <FaStar className="nav-icon"/>Favorites
                </NavLink>
            </div>

            <div className="navbar-actions">
                <span className="user-name">Hii,{authData?.name?.split('')[0]|| 'user'}</span>

                <button className="theme-toggle-btn" onClick={toggleTheme}
                aria-label="toggleTheme">
                    {theme === 'light' ? <FaMoon /> : <FaSun />}
                </button>
                <button className="logout-btn" onClick={handleLLogout}>
                    <FaSignOutAlt/> Logout
                </button>
            </div>
    </div>
    </nav>

  );
};

export default Navbar;