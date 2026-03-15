const fs = require('fs');
const path = require('path');
const parseResume = require('../services/resumeParser');
const analyzeResume = require('../services/aiService');
const calculateATS = require('../utils/atsCalculator');

exports.uploadResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'Please upload a resume file.' });
    }
    console.log('UPLOAD FILE', req.file);

    const filePath = req.file.path;
    let text;
    try {
      text = await parseResume(filePath);
    } catch (parseError) {
      fs.unlink(filePath, () => {});
      return res.status(400).json({ error: parseError.message || 'Could not parse resume file.' });
    }

    if (!text || text.trim().length === 0) {
      fs.unlink(filePath, () => {});
      return res.status(400).json({ error: 'Uploaded resume could not be parsed. Please use a readable text, PDF, or DOCX file.' });
    }

    const targetRole = req.body.targetRole || 'Software Engineer';
    const experienceLevel = req.body.experienceLevel || 'Mid-Level';
    const industry = req.body.industry || 'Technology';

    const analysis = await analyzeResume(text, { targetRole, experienceLevel, industry });
    const atsScore = calculateATS(analysis.overallScore);

    fs.unlink(filePath, () => {});

    return res.json({
      fileName: req.file.originalname,
      parsed: analysis.parsed,
      insights: analysis.insights,
      overallScore: analysis.overallScore,
      atsScore,
      summary: analysis.summary,
      suggestions: analysis.suggestions,
      detailedReview: analysis.detailedReview,
      sectionRecommendations: analysis.sectionRecommendations,
      reviewSections: analysis.reviewSections,
      technicalKeywords: analysis.technicalKeywords,
      meta: { targetRole, experienceLevel, industry },
    });
  } catch (error) {
    console.error('resume upload error', error);
    return res.status(500).json({ error: error.message || 'Failed to process resume.' });
  }
};
