import React from "react";

const AboutPage = () => (
  <div className="page about-page">
    <div className="about-hero">
      <div>
        <p className="eyebrow">Built for your career</p>
        <h1>We make resumes recruiter-ready in minutes.</h1>
        <p className="hero-copy">
          AI Resume Analyzer combines smart parsing, ATS scoring, and
          improvement guidance in one easy workflow so you can apply faster and
          with confidence.
        </p>
        <div className="hero-actions">
          <button className="btn">Start a resume check</button>
          <button className="btn secondary">Read success stories</button>
        </div>
      </div>
      <div className="about-image">
        <img
          src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80"
          alt="Team planning"
        />
      </div>
    </div>

    <div className="section" style={{ marginTop: "10px" }}>
      <h3>Team snapshots</h3>
      <div className="about-gallery" style={{ marginBottom: "12px" }}>
        <div className="about-image-card">
          <img
            src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80"
            alt="Team review"
          />
          <p>Smart resume checks in real-time.</p>
        </div>
        <div className="about-image-card">
          <img
            src="https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?auto=format&fit=crop&w=800&q=80"
            alt="Career insights"
          />
          <p>Built for growth.</p>
        </div>
        <div className="about-image-card">
          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80"
            alt="Success"
          />
          <p>Results that lead to interviews.</p>
        </div>
      </div>
    </div>

    <div className="card-row">
      <div className="about-card">
        <h3>Our mission</h3>
        <p>
          Help every candidate move from uncertainty to clarity with practical,
          data-backed resume feedback.
        </p>
      </div>
      <div className="about-card highlight">
        <h3>Trusted results</h3>
        <p>
          4.8 stars from thousands of job seekers, with fast improvements in
          interview invites.
        </p>
      </div>
      <div className="about-card">
        <h3>Data-driven advice</h3>
        <p>
          We map your resume language to real job descriptions for better match
          rates.
        </p>
      </div>
    </div>

    <div className="section">
      <h3>How it works</h3>
      <div className="timeline">
        <div>
          <strong>1.</strong> Upload your resume.
        </div>
        <div>
          <strong>2.</strong> Receive ATS score and keyword map.
        </div>
        <div>
          <strong>3.</strong> Apply quick rewrite actions and recheck.
        </div>
      </div>
    </div>

    <div className="section">
      <h3>Trust & impact</h3>
      <div className="card-row">
        <div className="about-card">
          <h4>1. Resume score improved</h4>
          <p>Users saw a 27% average score increase within 2 weeks of edits.</p>
        </div>
        <div className="about-card highlight">
          <h4>2. Faster application prep</h4>
          <p>
            Cut resume refinement time from hours to minutes with AI guidance.
          </p>
        </div>
        <div className="about-card">
          <h4>3. Better interview outcomes</h4>
          <p>
            Higher interview conversion when resumes include strong metrics.
          </p>
        </div>
      </div>
    </div>

    <div className="section">
      <h3>Why teams love it</h3>
      <div className="about-gallery">
        <div className="about-image-card">
          <img
            src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80"
            alt="Interview prep"
          />
          <p>Resume coaching made simple.</p>
        </div>
        <div className="about-image-card">
          <img
            src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=800&q=80"
            alt="Focused work"
          />
          <p>Focus on high-impact achievements.</p>
        </div>
        <div className="about-image-card">
          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80"
            alt="Success"
          />
          <p>Track progress with review history.</p>
        </div>
        <div className="about-image-card">
          <img
            src="https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?auto=format&fit=crop&w=800&q=80"
            alt="Team success"
          />
          <p>Build resumes teams trust for leadership roles.</p>
        </div>
      </div>
    </div>

    <div className="section">
      <h3>Resource center</h3>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "10px",
        }}
      >
        <div className="about-card">
          <h4>Resume templates</h4>
          <p>Choose from startup, enterprise, and leadership templates.</p>
        </div>
        <div className="about-card highlight">
          <h4>Interview guides</h4>
          <p>
            Prep questions and story bullets based on your resume strengths.
          </p>
        </div>
        <div className="about-card">
          <h4>Career content</h4>
          <p>
            Access quick tips on LinkedIn profile writing and networking
            follow-ups.
          </p>
        </div>
      </div>
    </div>
  </div>
);

export default AboutPage;
