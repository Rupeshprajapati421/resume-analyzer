import React from "react";
import ResumeUpload from "../components/ResumeUpload";

const UploadPage = ({ onUpload, uploadError, result }) => (
  <div className="page">
    {uploadError && <div className="error">{uploadError}</div>}
    <div className="upload-hero">
      <div>
        <p className="eyebrow">Resume Boost</p>
        <h1>Upload your resume, get instant AI feedback.</h1>
        <p>
          Pick your target role and let our AI highlight keywords, formatting,
          and ATS improvements in moments.
        </p>
        <div className="hero-actions">
          <button className="btn">Start Upload</button>
          <button className="btn secondary">See quick tips</button>
        </div>
      </div>
      <div className="upload-hero-image">
        <img
          src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=80"
          alt="Resume optimization"
        />
      </div>
    </div>

    <div className="upload-grid">
      <ResumeUpload onUpload={onUpload} />
      <div className="upload-info card">
        <h3>Upload guide</h3>
        <ul>
          <li>Use PDF or DOCX for best parsing accuracy</li>
          <li>Focus on relevant experience and keywords</li>
          <li>Match job title language for better ATS scores</li>
          <li>Review suggestions and resubmit quickly</li>
        </ul>
      </div>
    </div>

    {result && (
      <div className="analysis-card card">
        <h3>Latest analysis</h3>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
            gap: "8px",
            marginBottom: "8px",
          }}
        >
          <div>
            <strong>ATS Score</strong>
            <div>{result.atsScore ?? "N/A"}</div>
          </div>
          <div>
            <strong>Overall</strong>
            <div>{result.overallScore ?? "N/A"}/100</div>
          </div>
          <div>
            <strong>Keywords</strong>
            <div>{result.technicalKeywords?.length || 0}</div>
          </div>
        </div>
        <p>
          <strong>Detected text snippet:</strong>
        </p>
        <div className="analysis-text">{result.parsed?.slice(0, 260)}...</div>
        <p>
          <strong>Top suggestions</strong>
        </p>
        <ul>
          {result.suggestions?.slice(0, 5).map((item, idx) => (
            <li key={`preview-suggestion-${idx}`}>{item}</li>
          ))}
        </ul>
        <p className="tip">
          Use the full review page for section-level improvements and AI rewrite
          guidance.
        </p>
      </div>
    )}

    <div className="section" style={{ marginTop: "16px" }}>
      <h2>Resume best practices</h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
          gap: "8px",
        }}
      >
        <div className="card-alt">
          <strong>Be concise</strong>
          <p>Use 3-5 bullets per role and keep the resume focused.</p>
        </div>
        <div className="card-alt">
          <strong>Quantify results</strong>
          <p>Include metrics like % improvements, money saved, and scale.</p>
        </div>
        <div className="card-alt">
          <strong>Use keywords</strong>
          <p>Match terms from your target job description in each section.</p>
        </div>
      </div>
    </div>
  </div>
);

export default UploadPage;
