import React from "react";

const Footer = () => (
  <footer className="footer">
    <div className="footer-brand">
      <strong>AI Resume Analyzer</strong>
      <p>Fast, role-aware resume scoring and feedback for job seekers.</p>
      <p className="footer-tag">
        Turn every resume into a recruiter-ready story.
      </p>
    </div>
    <div className="footer-links">
      <h4>Product</h4>
      <a href="/">Home</a>
      <a href="/upload">Upload Resume</a>
      <a href="/features">Features</a>
      <a href="/about">About</a>
    </div>
    <div className="footer-links">
      <h4>Resources</h4>
      <a href="/">ATS Guide</a>
      <a href="/">Templates</a>
      <a href="/">Interview Prep</a>
      <a href="/">Career Tips</a>
    </div>
    <div className="footer-contact">
      <h4>Contact</h4>
      <p>📍 Remote</p>
      <p>✉️ hello@airesume.ai</p>
      <p>📞 +1 (555) 123-4567</p>
      <div className="footer-social">
        <a href="#">LinkedIn</a>
        <a href="#">X</a>
        <a href="#">Github</a>
      </div>
    </div>
  </footer>
);

export default Footer;
