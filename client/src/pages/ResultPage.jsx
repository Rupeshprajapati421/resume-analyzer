import React from "react";
import ResumeResult from "../components/ResumeResult";

const ResultPage = ({ result, onBack }) => (
  <div className="page">
    <button onClick={onBack} className="btn secondary">
      Upload another resume
    </button>
    <ResumeResult result={result} />
  </div>
);

export default ResultPage;
