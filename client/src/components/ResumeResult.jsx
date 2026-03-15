import React from "react";
import ATSScore from "./ATSScore";

const ResumeResult = ({ result }) => {
  if (!result) return null;

  const totalWords = result.insights?.totalWords || 0;
  const readingTime = Math.max(1, Math.ceil(totalWords / 200));
  const keywords = result.insights?.technicalKeywords || [];
  const keywordDensity = totalWords
    ? ((keywords.length / totalWords) * 100).toFixed(1)
    : "0.0";

  return (
    <section className="result card">
      <div className="result-top">
        <div>
          <h2>Resume Analysis</h2>
          <p className="subtle">
            Personalized insights for your job target and employer-readiness.
          </p>
        </div>
        <div className="badge-row">
          <div className="mini-badge">
            ATS: <ATSScore score={result.atsScore} />
          </div>
          <div className="mini-badge">
            Score: <strong>{result.overallScore}/100</strong>
          </div>
          <div className="mini-badge">Read time: {readingTime} min</div>
        </div>
      </div>

      {result.meta && (
        <div className="panel">
          <h3>Target preferences</h3>
          <div className="meta-grid">
            <span>
              <strong>Role:</strong> {result.meta.targetRole}
            </span>
            <span>
              <strong>Experience:</strong> {result.meta.experienceLevel}
            </span>
            <span>
              <strong>Industry:</strong> {result.meta.industry}
            </span>
          </div>
        </div>
      )}

      <div className="stat-grid">
        <div>
          <strong>File:</strong> {result.fileName}
        </div>
        <div>
          <strong>Word Count:</strong> {totalWords}
        </div>
        <div>
          <strong>Keyword density:</strong> {keywordDensity}%
        </div>
        <div>
          <strong>Study time:</strong> {readingTime} min
        </div>
      </div>

      <div className="panel">
        <h3>ATS score and priority</h3>
        <p className="ats-summary">
          Your resume ATS score is <strong>{result.atsScore}</strong>.
        </p>
        <p>
          {result.summary ||
            "Keep your resume concise, structured, and keyword-rich."}
        </p>
      </div>

      <div className="panel">
        <h3>What to add/change in each section</h3>
        <div className="section-grid">
          <div>
            <strong>Profile</strong>
            <p>{result.sectionRecommendations?.summary}</p>
          </div>
          <div>
            <strong>Experience</strong>
            <p>{result.sectionRecommendations?.experience}</p>
          </div>
          <div>
            <strong>Skills</strong>
            <p>{result.sectionRecommendations?.skills}</p>
          </div>
          <div>
            <strong>Education</strong>
            <p>{result.sectionRecommendations?.education}</p>
          </div>
        </div>
      </div>

      <div className="panel">
        <h3>Detailed AI review</h3>
        {result.reviewSections ? (
          <div className="section-grid">
            <div>
              <strong>Profile</strong>
              <p>{result.reviewSections.summary}</p>
            </div>
            <div>
              <strong>Experience</strong>
              <p>{result.reviewSections.experience}</p>
            </div>
            <div>
              <strong>Skills</strong>
              <p>{result.reviewSections.skills}</p>
            </div>
            <div>
              <strong>Education</strong>
              <p>{result.reviewSections.education}</p>
            </div>
          </div>
        ) : result.detailedReview?.length > 0 ? (
          <ul>
            {result.detailedReview.map((item, i) => (
              <li key={`detail-${i}`}>{item}</li>
            ))}
          </ul>
        ) : (
          <p>
            No detailed review was generated yet. Rerun analysis after updates.
          </p>
        )}
      </div>

      <div className="panel">
        <h3>Quick improvement actions</h3>
        <ul>
          <li>Use metrics (%, $, time) in each experience bullet.</li>
          <li>Match 3–5 keywords from your target job description.</li>
          <li>Use consistent section formatting and dates.</li>
        </ul>
      </div>

      <div className="panel">
        <h3>Extra resume resources</h3>
        <div className="feature-row">
          <div>✅ Use active, concise verbs</div>
          <div>✅ Keep one-page for early career</div>
          <div>✅ Add outcomes and tools</div>
        </div>
      </div>

      <div className="panel">
        <h3>Technical Keywords Detected ({keywords.length})</h3>
        <p>
          {keywords.length
            ? keywords.join(", ")
            : "No keywords detected yet. Add role-specific keywords like JavaScript, SQL, AWS."}
        </p>
      </div>

      <div className="panel">
        <h3>Top Suggestions</h3>
        <ul>
          {result.suggestions.map((s, i) => (
            <li key={i}>{s}</li>
          ))}
        </ul>
      </div>

      <div className="panel">
        <h3>Parsed excerpt</h3>
        <p className="excerpt">
          {result.parsed.slice(0, 450)}
          {result.parsed.length > 450 ? "..." : ""}
        </p>
      </div>

      <div className="panel quick-improvements">
        <h3>Quick tweaks (apply now)</h3>
        <div className="chips-row">
          <span className="chip">Switch to bullet achievements</span>
          <span className="chip">Add quantifiable outcomes</span>
          <span className="chip">Include relevant technical keywords</span>
          <span className="chip">Use active verbs</span>
        </div>
      </div>
    </section>
  );
};

export default ResumeResult;
