import React from "react";

const FeaturesPage = () => (
  <div className="page">
    <div className="features-hero">
      <div>
        <p className="eyebrow">Features</p>
        <h1>Everything you need to build a high-impact resume.</h1>
        <p>
          Our AI pipeline combines parsing, score analysis, and suggestion
          commits to help you improve each section quickly.
        </p>
        <div className="hero-actions">
          <button className="btn">Upload now</button>
          <button className="btn secondary">See how it works</button>
        </div>
      </div>
      <div className="features-hero-card">
        <img
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80"
          alt="Focused career planning"
        />
        <div>
          <h3>Smart scoring and suggestions</h3>
          <p>
            Real-time recommendations tailored to your industry and role
            preference.
          </p>
        </div>
      </div>
    </div>

    <div className="section" style={{ padding: "0 0 10px 0" }}>
      <h3>Quick visual insights</h3>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "10px",
        }}
      >
        <div
          className="feature-item"
          style={{ padding: "10px", background: "#fff", borderRadius: "10px" }}
        >
          <img
            src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=900&q=80"
            alt="Dashboard view"
            style={{
              width: "100%",
              borderRadius: "8px",
              height: "130px",
              objectFit: "cover",
            }}
          />
          <h3>Dashboard snapshots</h3>
          <p>Visualize your score and improvements in one glance.</p>
        </div>
        <div
          className="feature-item"
          style={{ padding: "10px", background: "#fff", borderRadius: "10px" }}
        >
          <img
            src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=900&q=80"
            alt="Team feedback"
            style={{
              width: "100%",
              borderRadius: "8px",
              height: "130px",
              objectFit: "cover",
            }}
          />
          <h3>Feedback highlights</h3>
          <p>Get quick pointers for formatting, keywords, and bullet impact.</p>
        </div>
      </div>
    </div>

    <div className="section">
      <h2>Why this works</h2>
      <div className="stats-grid">
        <div className="stats-card">
          <h3>Fast insights</h3>
          <p>Get full resume feedback in under 20 seconds.</p>
        </div>
        <div className="stats-card">
          <h3>Data-backed</h3>
          <p>Keyword and role matching based on real job descriptions.</p>
        </div>
        <div className="stats-card">
          <h3>Continuous improvement</h3>
          <p>Re-upload until your ATS score is in the top range.</p>
        </div>
      </div>
    </div>

    <div className="section">
      <h2>Feature highlights</h2>
      <div className="feature-grid">
        <div className="feature-item">
          <img
            src="https://images.unsplash.com/photo-1474631245212-32dc3c8310c6?auto=format&fit=crop&w=700&q=80"
            alt="ATS metrics"
          />
          <h3>ATS Score Breakdown</h3>
          <p>
            Detailed scoring across sections, keyword match, and formatting.
          </p>
        </div>
        <div className="feature-item">
          <img
            src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=700&q=80"
            alt="Resume editing"
          />
          <h3>Action Suggestions</h3>
          <p>Practical, sentence-level rewrite suggestions for each section.</p>
        </div>
        <div className="feature-item">
          <img
            src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=700&q=80"
            alt="Progress tracking"
          />
          <h3>Review History</h3>
          <p>See your score trend over time and know what improved.</p>
        </div>
        <div className="feature-item">
          <img
            src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=700&q=80"
            alt="Team
            workflow"
          />
          <h3>Team-ready templates</h3>
          <p>
            Use curated templates for technical, business, and design roles.
          </p>
        </div>
      </div>
    </div>

    <div className="section">
      <h2>More than a score</h2>
      <div className="stats-grid">
        <div className="stats-card">
          <h3>Resume clarity</h3>
          <p>Section-level clarity and readability feedback for recruiters.</p>
        </div>
        <div className="stats-card">
          <h3>Keyword match</h3>
          <p>Smart keyword extraction with role-specific focus areas.</p>
        </div>
        <div className="stats-card">
          <h3>Formatting checks</h3>
          <p>Flag inconsistent dates, spacing, and bullet style issues.</p>
        </div>
      </div>
    </div>

    <div className="section">
      <h2>Extended insights</h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "10px",
        }}
      >
        <div className="card-alt">
          <h3>Resume health</h3>
          <p>Detect missing sections and weak bullets automatically.</p>
        </div>
        <div className="card-alt">
          <h3>Job match</h3>
          <p>Compare your resume against your selected job target.</p>
        </div>
        <div className="card-alt">
          <h3>Action plan</h3>
          <p>Get specific rewrite steps for each section.</p>
        </div>
      </div>
      <div
        style={{
          marginTop: "12px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
          gap: "10px",
        }}
      >
        <div
          className="feature-item"
          style={{ padding: "10px", background: "#fff", borderRadius: "10px" }}
        >
          <img
            src="https://images.unsplash.com/photo-1487014679447-9f8336841d58?auto=format&fit=crop&w=900&q=80"
            alt="Resume team"
            style={{
              width: "100%",
              borderRadius: "8px",
              height: "130px",
              objectFit: "cover",
            }}
          />
          <h3>Visual feedback</h3>
          <p>See clear label-based insights for each section.</p>
        </div>
        <div
          className="feature-item"
          style={{ padding: "10px", background: "#fff", borderRadius: "10px" }}
        >
          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80"
            alt="Career goals"
            style={{
              width: "100%",
              borderRadius: "8px",
              height: "130px",
              objectFit: "cover",
            }}
          />
          <h3>Planning board</h3>
          <p>Align your resume with your next career move.</p>
        </div>
      </div>
    </div>
  </div>
);

export default FeaturesPage;
