import React from "react";

const Home = () => (
  <div className="page" style={{ background: "#fff", padding: "20px 18px" }}>
    <div style={{ marginBottom: "20px" }}>
      <p className="eyebrow">Career AI</p>
      <h1 style={{ margin: "10px 0", fontSize: "2rem" }}>
        Make your resume stand out.
      </h1>
      <p style={{ color: "#334155", maxWidth: "720px", lineHeight: "1.55" }}>
        Upload your resume, choose your target role and industry, and get
        AI-driven suggestions for ATS and recruiter-ready improvements.
      </p>
      <div className="hero-actions" style={{ marginTop: "14px" }}>
        <button className="btn">Upload resume</button>
        <button className="btn secondary">Learn how</button>
      </div>
    </div>

    <div
      className="hero-image-row"
      style={{
        marginBottom: "16px",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
        gap: "10px",
      }}
    >
      <div className="card-alt" style={{ padding: "10px" }}>
        <img
          src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=80"
          alt="Resume review"
          style={{
            width: "100%",
            borderRadius: "12px",
            objectFit: "cover",
            height: "180px",
          }}
        />
        <h3 style={{ marginTop: "10px" }}>Resume in minutes</h3>
        <p>Upload once and get quick, detailed feedback.</p>
      </div>
      <div className="card-alt" style={{ padding: "10px" }}>
        <img
          src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=80"
          alt="Job search"
          style={{
            width: "100%",
            borderRadius: "12px",
            objectFit: "cover",
            height: "180px",
          }}
        />
        <h3 style={{ marginTop: "10px" }}>Job-specific keywords</h3>
        <p>Tailored suggestions for your target role and industry.</p>
      </div>
    </div>

    <div
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "12px",
        marginBottom: "16px",
      }}
    >
      <div className="card-alt">
        <h3>Fast analysis</h3>
        <p>Get instant ATS score, keywords, and section-level actions.</p>
      </div>
      <div className="card-alt">
        <h3>Role matching</h3>
        <p>Compare your resume to your target role and industry preferences.</p>
      </div>
    </div>

    <section style={{ marginBottom: "16px" }}>
      <h2 style={{ marginBottom: "8px" }}>How it works</h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "10px",
        }}
      >
        <div className="card-alt">
          <strong>1. Upload</strong>
          <p>Upload PDF/DOCX or text.</p>
        </div>
        <div className="card-alt">
          <strong>2. Analyze</strong>
          <p>Receive ATS and section insights.</p>
        </div>
        <div className="card-alt">
          <strong>3. Improve</strong>
          <p>Edit with targeted advice and rerun.</p>
        </div>
      </div>
    </section>

    <section style={{ marginBottom: "16px" }}>
      <h2>What you get</h2>
      <ul style={{ marginLeft: "20px", color: "#2d3748" }}>
        <li>Detailed resume parsing with skills extraction.</li>
        <li>Target-role and experience-level tailored feedback.</li>
        <li>Clear rewrite suggestions for each resume section.</li>
      </ul>
    </section>

    <section style={{ marginBottom: "16px" }}>
      <h2>In-app resources</h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "10px",
        }}
      >
        <div className="card-alt">
          <strong>Keyword library</strong>
          <p>Recommended role-specific keywords based on job target.</p>
        </div>
        <div className="card-alt">
          <strong>Bullet writing</strong>
          <p>Templates for achievements that recruiters love.</p>
        </div>
        <div className="card-alt">
          <strong>ATS checks</strong>
          <p>Identify formatting and section issues quickly.</p>
        </div>
      </div>
    </section>

    <section style={{ marginBottom: "16px" }}>
      <h2>Success stories</h2>
      <div style={{ display: "grid", gap: "10px" }}>
        <div className="testimonial">
          "I improved my interview rate by 2x after one upload."{" "}
          <span>— Priya, Data Analyst</span>
        </div>
        <div className="testimonial">
          "Actionable resume suggestions saved me hours."{" "}
          <span>— Mark, Software Developer</span>
        </div>
      </div>
    </section>

    <section style={{ marginBottom: "16px" }}>
      <h2>Visual journals</h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "10px",
        }}
      >
        <div className="card-alt" style={{ padding: "10px" }}>
          <img
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80"
            alt="Writing resume"
            style={{
              width: "100%",
              borderRadius: "12px",
              objectFit: "cover",
              height: "140px",
            }}
          />
          <p>See your resume improvements in a clear, visual dashboard.</p>
        </div>
        <div className="card-alt" style={{ padding: "10px" }}>
          <img
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80"
            alt="Career planning"
            style={{
              width: "100%",
              borderRadius: "12px",
              objectFit: "cover",
              height: "140px",
            }}
          />
          <p>Track recruiter-ready changes and iterate faster.</p>
        </div>
      </div>
    </section>
  </div>
);

export default Home;
