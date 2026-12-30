const fs = require('fs');
const path = require('path');
const { isAuthorized } = require('./unlock');

module.exports = function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (!isAuthorized(req)) {
    return res.status(401).send('Access code required');
  }

  const filePath = path.join(process.cwd(), 'private', 'Eden-Mazzola-Resume.pdf');
  if (!fs.existsSync(filePath)) {
    return res.status(404).send('Resume not found');
  }

  const pdf = fs.readFileSync(filePath);
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', 'attachment; filename="Eden-Mazzola-Resume.pdf"');
  return res.status(200).send(pdf);
};
