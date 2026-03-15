import React from "react";

const ReviewsPage = ({ reviews }) => {
  return (
    <div className="page">
      <div className="review-hero">
        <div>
          <h1>My Resume Reviews</h1>
          <p>
            Track your recent resume uploads, scores, and improvement progress.
          </p>
        </div>
        <div className="review-hero-image">
          <img
            src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=900&q=80"
            alt="Progress tracking"
          />
        </div>
      </div>
      {reviews.length === 0 ? (
        <div className="card empty-review">
          <img
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=80"
            alt="No reviews yet"
          />
          <p>
            No reviews yet. Upload your first resume to start building your
            record.
          </p>
        </div>
      ) : (
        <div className="review-list">
          {reviews.slice(0, 10).map((r, i) => (
            <div className="card" key={`${r.fileName}-${i}`}>
              <div className="review-row">
                <strong>{r.fileName}</strong>
                <span>Score: {r.overallScore}/100</span>
                <span>ATS: {r.atsScore}</span>
              </div>
              <div className="review-row">
                <small>Role: {r.meta?.targetRole || "N/A"}</small>
                <small>Industry: {r.meta?.industry || "N/A"}</small>
              </div>
              <p>{r.suggestions?.[0] || "No suggestions"}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ReviewsPage;
