import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = ({ user, onLogout }) => (
  <header className="navbar">
    <div>
      <div className="brand">AI Resume Analyzer</div>
      <div className="tag">Resume scoring, ATS check, and insights</div>
    </div>
    <nav className="nav-links">
      <NavLink
        to="/"
        className={({ isActive }) => (isActive ? "link active" : "link")}
      >
        Home
      </NavLink>
      <NavLink
        to="/features"
        className={({ isActive }) => (isActive ? "link active" : "link")}
      >
        Features
      </NavLink>
      <NavLink
        to="/about"
        className={({ isActive }) => (isActive ? "link active" : "link")}
      >
        About
      </NavLink>
      {user && (
        <>
          <NavLink
            to="/upload"
            className={({ isActive }) => (isActive ? "link active" : "link")}
          >
            Upload
          </NavLink>
          <NavLink
            to="/reviews"
            className={({ isActive }) => (isActive ? "link active" : "link")}
          >
            Reviews
          </NavLink>
        </>
      )}
    </nav>
    <div className="nav-right">
      {user ? (
        <>
          <span className="nav-user">{user.name}</span>
          <button className="btn secondary btn-sm" onClick={onLogout}>
            Logout
          </button>
        </>
      ) : (
        <NavLink to="/login" className="btn btn-sm">
          Login / Signup
        </NavLink>
      )}
    </div>
  </header>
);

export default Navbar;
