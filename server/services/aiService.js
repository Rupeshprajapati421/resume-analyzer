const fetch = global.fetch || require('node-fetch');

const keywordWeights = {
  javascript: 10,
  react: 10,
  node: 8,
  express: 7,
  sql: 7,
  aws: 8,
  docker: 8,
  python: 9,
  'machine learning': 10,
  leadership: 6,
  communication: 5,
  teamwork: 5,
  agile: 6,
  cloud: 8,
};

const extractSections = (text) => {
  const lower = text.toLowerCase();
  return {
    summary: /summary|profile/.test(lower) ? 1 : 0,
    experience: /experience/.test(lower) ? 1 : 0,
    skills: /skill/.test(lower) ? 1 : 0,
    education: /education/.test(lower) ? 1 : 0,
  };
};

const parseKeywords = (text) => {
  const lower = text.toLowerCase();
  const found = [];
  let score = 0;
  Object.entries(keywordWeights).forEach(([keyword, weight]) => {
    if (lower.includes(keyword)) {
      found.push(keyword);
      score += weight;
    }
  });

  const lengthScore = Math.min(20, Math.max(0, Math.floor(text.length / 250)));
  score += lengthScore;

  return { found, score };
};

const generateSectionReviews = (insights, sections, keywords) => {
  const sectionReviews = {
    summary: 'Your summary/profile should briefly describe your role, key skills, and the kind of value you bring. Use 2–3 strong sentences and avoid vague phrases.',
    experience: 'Your experience section should list roles in reverse chronological order with bullet points describing impact, metrics, results, and tools used. Keep each bullet concise but specific.',
    skills: 'Use a dedicated technical skills section to list key tools, languages, and competencies in keyword form. Group by category (e.g., Programming, Cloud, Data, Tools).',
    education: 'Include degree, institution, graduation date, and relevant certifications or coursework. Keep it short and factual, and include honors if relevant.',
  };

  if (sections.experience === 0) {
    sectionReviews.experience += ' Add an experience block with job title, company, dates, and 3–5 impact bullets.';
  }
  if (sections.skills === 0) {
    sectionReviews.skills += ' Add a clear "Skills" heading and 10–15 role-specific keywords that match the target job description.';
  }
  if (sections.education === 0) {
    sectionReviews.education += ' Add an education entry or certification details to strengthen background context.';
  }

  const detailed = [];
  if (insights.totalWords < 400) {
    detailed.push('Resume is short; include more achievements and quantifiable results to improve recruiter screening.');
  }
  if (keywords.length === 0) {
    detailed.push('No role-specific keywords were detected; tailor your resume with keywords from the target job description.');
  }
  if (sections.summary === 0) {
    detailed.push('Add a summary/profile section to quickly state your career direction and top strengths.');
  }

  return { sectionReviews, detailedReview: detailed };
};

const openaiApiKey = process.env.OPENAI_API_KEY;
const defaultModel = process.env.OPENAI_MODEL || 'gpt-4.1-mini';

const callOpenAIReview = async (text, role, experience, industry) => {
  if (!openaiApiKey) return null;

  const prompt = `You are an expert resume optimization AI. Compare this resume to the target role: ${role}, experience level: ${experience}, and industry: ${industry}. Provide concise, actionable suggestions and role-focused improvements. Return ONLY a JSON object with these keys: overallScore (0-100), summary, suggestions (array), sectionRecommendations (summary, experience, skills, education), reviewSections (summary, experience, skills, education), detailedReview (array), technicalKeywords (array).`;

  const requestBody = {
    model: defaultModel,
    input: `${prompt}\n\nResume text:\n${text}`,
  };

  try {
    const response = await fetch('https://api.openai.com/v1/responses', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${openaiApiKey}`,
      },
      body: JSON.stringify(requestBody),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('OpenAI response error:', response.status, errorText);
      return null;
    }

    const data = await response.json();
    const outputText = data?.output?.[0]?.content?.find((c) => c.type === 'output_text')?.text || '';
    if (!outputText) return null;

    const trimmed = outputText.trim();
    const jsonStart = trimmed.indexOf('{');
    const jsonEnd = trimmed.lastIndexOf('}');
    if (jsonStart === -1 || jsonEnd === -1) return null;

    const jsonString = trimmed.slice(jsonStart, jsonEnd + 1);
    const parsed = JSON.parse(jsonString);
    return {
      overallScore: Number(parsed.overallScore) || null,
      summary: parsed.summary || null,
      suggestions: Array.isArray(parsed.suggestions) ? parsed.suggestions : [],
      detailedReview: Array.isArray(parsed.detailedReview) ? parsed.detailedReview : [],
      sectionRecommendations: parsed.sectionRecommendations || {},
      reviewSections: parsed.reviewSections || {},
      technicalKeywords: Array.isArray(parsed.technicalKeywords) ? parsed.technicalKeywords : [],
    };
  } catch (error) {
    console.error('OpenAI review failed:', error?.message || error);
    return null;
  }
};

module.exports = async (parsedText, options = {}) => {
  const cleaned = (parsedText || '').replace(/\s+/g, ' ').trim();
  const insights = {
    totalWords: cleaned.split(' ').filter(Boolean).length,
    readingTime: Math.max(1, Math.ceil(cleaned.split(' ').filter(Boolean).length / 200)),
  };
  const targetRole = options.targetRole || 'Software Engineer';
  const experienceLevel = options.experienceLevel || 'Mid-Level';
  const industry = options.industry || 'Technology';
  const sections = extractSections(cleaned);
  const { found, score } = parseKeywords(cleaned);
  const normalized = Math.min(100, Math.max(0, Math.round((score / 80) * 100)));

  const suggestions = [];
  if (cleaned.length < 600) suggestions.push('Add more detail about your experience and achievements.');
  if (!found.includes('react')) suggestions.push('Add React or frontend framework experience if relevant.');
  if (!found.includes('leadership')) suggestions.push('Include leadership or collaboration outcomes.');
  if (!sections.experience) suggestions.push('Add a clear Experience section with companies, dates, and quantifiable achievements.');
  if (!sections.skills) suggestions.push('Add a dedicated Skills section with relevant keywords.');

  const sectionData = generateSectionReviews({ ...insights, length: cleaned.length }, sections, found);

  const sectionRecommendations = {
    summary: 'Add 2-3 sentences that describe your role, strengths, and target contributions.',
    experience: 'Use bullet points with metrics (e.g., reduced cost by 20%, shipped 3 products).',
    skills: 'List core technical skills and tools relevant to your target role. Prioritize 10–12 keywords.',
    education: 'Include degree, institution, graduation year, and relevant courses/certifications.',
  };

  const baseResult = {
    parsed: cleaned,
    insights,
    overallScore: normalized,
    technicalKeywords: found,
    suggestions,
    detailedReview: sectionData.detailedReview,
    sectionRecommendations,
    reviewSections: sectionData.sectionReviews,
    summary: `Resume is ${normalized}/100 with ${found.length} technical keywords detected. Focus on structured sections and improved metrics.`,
  };

  const openaiReview = await callOpenAIReview(cleaned, targetRole, experienceLevel, industry);
  if (openaiReview) {
    return {
      ...baseResult,
      overallScore: openaiReview.overallScore ? Math.min(100, Math.max(0, Math.round(openaiReview.overallScore))) : baseResult.overallScore,
      summary: openaiReview.summary || baseResult.summary,
      suggestions: openaiReview.suggestions.length > 0 ? openaiReview.suggestions : baseResult.suggestions,
      detailedReview: openaiReview.detailedReview.length > 0 ? openaiReview.detailedReview : baseResult.detailedReview,
      sectionRecommendations: Object.keys(openaiReview.sectionRecommendations || {}).length
        ? openaiReview.sectionRecommendations
        : baseResult.sectionRecommendations,
      reviewSections: Object.keys(openaiReview.reviewSections || {}).length
        ? openaiReview.reviewSections
        : baseResult.reviewSections,
      technicalKeywords: openaiReview.technicalKeywords.length > 0 ? openaiReview.technicalKeywords : baseResult.technicalKeywords,
      aiModelUsed: defaultModel,
      targetRole,
      experienceLevel,
      industry,
    };
  }

  return { ...baseResult, targetRole, experienceLevel, industry };
};
