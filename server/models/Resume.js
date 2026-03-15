// Minimal in-memory model; replace with DB model in production.
class Resume {
  constructor({ fileName, overallScore, atsScore, insights, suggestions }) {
    this.id = Date.now().toString();
    this.fileName = fileName;
    this.overallScore = overallScore;
    this.atsScore = atsScore;
    this.insights = insights;
    this.suggestions = suggestions;
  }
}

module.exports = Resume;
