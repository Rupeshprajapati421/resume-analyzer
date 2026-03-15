import React, { useState } from "react";

const ResumeUpload = ({ onUpload }) => {
  const [file, setFile] = useState(null);
  const [targetRole, setTargetRole] = useState("Software Engineer");
  const [experienceLevel, setExperienceLevel] = useState("Mid-Level");
  const [industry, setIndustry] = useState("Technology");

  const submit = async (e) => {
    e.preventDefault();
    if (!file) return;
    onUpload(file, { targetRole, experienceLevel, industry });
  };

  return (
    <form onSubmit={submit} className="card">
      <h2>Upload your resume</h2>
      <div className="option-grid">
        <label>
          Target role
          <select
            value={targetRole}
            onChange={(e) => setTargetRole(e.target.value)}
          >
            <option>Software Engineer</option>
            <option>Data Scientist</option>
            <option>Product Manager</option>
            <option>Sales</option>
            <option>Design</option>
          </select>
        </label>
        <label>
          Experience level
          <select
            value={experienceLevel}
            onChange={(e) => setExperienceLevel(e.target.value)}
          >
            <option>Entry-Level</option>
            <option>Mid-Level</option>
            <option>Senior-Level</option>
            <option>Leadership</option>
          </select>
        </label>
        <label>
          Industry
          <select
            value={industry}
            onChange={(e) => setIndustry(e.target.value)}
          >
            <option>Technology</option>
            <option>Finance</option>
            <option>Healthcare</option>
            <option>Consulting</option>
            <option>Other</option>
          </select>
        </label>
      </div>
      <input
        type="file"
        accept=".txt,.pdf,.doc,.docx"
        onChange={(e) => setFile(e.target.files[0])}
      />
      <button type="submit" className="btn">
        Analyze Resume
      </button>
      <p className="tip">Accepted: txt/pdf/doc/docx. Max 3MB.</p>
    </form>
  );
};

export default ResumeUpload;
