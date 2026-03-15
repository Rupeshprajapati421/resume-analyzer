module.exports = (score) => {
  if (score >= 85) return 'Excellent (90)';
  if (score >= 70) return 'Good (75)';
  if (score >= 50) return 'Fair (55)';
  return 'Needs improvement (40)';
};
