import React from "react";

const LogoutPage = ({ onHome }) => {
  return (
    <div className="page">
      <h1>Logged Out</h1>
      <p>You have been logged out successfully.</p>
      <button className="btn" onClick={onHome}>
        Return to login
      </button>
    </div>
  );
};

export default LogoutPage;
