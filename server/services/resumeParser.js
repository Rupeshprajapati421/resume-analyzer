const fs = require('fs');
const path = require('path');
const pdfParse = require('pdf-parse');
const mammoth = require('mammoth');

const parseTxt = (filePath) =>
  new Promise((resolve, reject) => {
    fs.readFile(filePath, 'utf8', (err, data) => {
      if (err) return reject(err);
      resolve(data.replace(/\r\n/g, '\n').trim());
    });
  });

const parsePdf = async (filePath) => {
  const data = fs.readFileSync(filePath);
  const parsed = await pdfParse(data);
  return parsed.text.trim();
};

const parseDocx = async (filePath) => {
  const result = await mammoth.extractRawText({ path: filePath });
  return result.value.trim();
};

module.exports = async (filePath) => {
  const ext = path.extname(filePath).toLowerCase();

  if (ext === '.txt') return await parseTxt(filePath);
  if (ext === '.pdf') return await parsePdf(filePath);
  if (ext === '.docx') return await parseDocx(filePath);

  // For .doc and unknown, read as raw and fallback
  if (ext === '.doc') {
    const data = fs.readFileSync(filePath, 'utf8');
    return data.replace(/\r\n/g, '\n').trim();
  }

  throw new Error('Unsupported resume format');
};
