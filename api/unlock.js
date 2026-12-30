const crypto = require('crypto');

const ACCESS_CODE = process.env.PORTFOLIO_ACCESS_CODE || 'spider79';
const COOKIE_SECRET = process.env.PORTFOLIO_COOKIE_SECRET || ACCESS_CODE + '-eden-portfolio-salt';

function makeToken() {
  return crypto.createHmac('sha256', COOKIE_SECRET).update('unlocked-v1').digest('hex');
}

function parseCookies(header) {
  const out = {};
  if (!header) return out;
  for (const part of header.split(';')) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    const k = part.slice(0, idx).trim();
    const v = part.slice(idx + 1).trim();
    out[k] = decodeURIComponent(v);
  }
  return out;
}

function isAuthorized(req) {
  const cookies = parseCookies(req.headers.cookie);
  const token = cookies.eden_access;
  if (!token) return false;
  const expected = makeToken();
  if (token.length !== expected.length) return false;
  return crypto.timingSafeEqual(Buffer.from(token), Buffer.from(expected));
}

const PRIVATE_CONTENT = {
  experienceDetails: {
    somethings: {
      subtitle: 'Teen Mental Health & Mentorship Platform',
      bullets: [
        'Solo/lead mobile engineer owning the React Native / Expo app across iOS and Android, Expo SDK, and offline-first functionality for poor or no connection.',
        'Built flagship features end-to-end across the entire stack (React Native app, backend APIs, Postgres DB, and React mentor web app): the Hub (offline exercises, mixtapes, solo & joint activities), Instagram-style Stories, Teen Wall, and teen-mentor activities (Hot Takes, Deep Thoughts, Connect Cards), driving first interactions and 7-day & 90-day retention.',
        'Collaborated continuously with Design and Product from concept to launch, while meeting weekly with Commercial and Operations to align with state launches.'
      ]
    },
    bighealth: {
      subtitle: 'Digital Therapeutics',
      bullets: [
        'Built a greenfield, customer-facing React Native mobile app (0 → 1) for depression treatment on a lean team, owning core architecture and implementation.',
        'Initiated and drove a ~9-month rebuild of the flagship React Native app for performance, maintainability, and long-term scalability.',
        'Partnered daily with Product and Design to define scope, break down ambiguous work, and iterate from real usage.'
      ]
    },
    asana: {
      subtitle: 'Product Management SaaS',
      bullets: [
        'Rebuilt/modernized major parts of <code>asana.com</code> from PHP to React, improving maintainability and shipping velocity.',
        'Built Edit-on-Glass application supporting continuous integration and internationalization for global customers.',
        'Owned large portions of the unauthenticated customer-facing site with React, TypeScript, Next.js, and Node.js (deployed on Vercel).'
      ]
    },
    capitalone: {
      subtitle: '',
      bullets: [
        'Created and led the Enterprise Tag Management team (4 engineers), owning a cross-functional platform and federated cross-LOB repo.',
        'Spearheaded AB-Testing on the Homepage/Digital Experimentation team — rebuilt the contracted tool in-house (Angular/Node/MongoDB POC) and set company-wide standards.',
        'Built customer-facing front-end apps and a real-time Node/Express/Socket.io dashboard consuming Kafka topics.'
      ]
    },
    qubit: {
      subtitle: '',
      bullets: [
        'First engineer in Qubit’s West Coast office; hired, led, and mentored engineers collaborating with London and New York teams.',
        'Sonoma State University — B.S. in Chemistry, minors in Astronomy & Sociology (2013). AWS Solutions Architect – Associate (2024).'
      ]
    }
  },
  faqItems: [
    { question: 'What have you been working on lately?', answer: 'Written answer coming soon.' },
    { question: 'What are you looking for in your next role?', answer: 'Written answer coming soon.' },
    { question: 'Would you be willing to relocate or work in-office?', answer: 'Written answer coming soon.' },
    { question: 'What is your compensation range?', answer: 'Written answer coming soon.' }
  ],
  projectDemos: [
    {
      title: 'Project Demos & Walkthroughs',
      caption: 'Unlocked view — ready for your project screenshots, screen recordings, and architecture walkthroughs.'
    }
  ]
};

module.exports = function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method === 'GET') {
    if (!isAuthorized(req)) {
      return res.status(401).json({ unlocked: false });
    }
    return res.status(200).json({ unlocked: true, content: PRIVATE_CONTENT });
  }

  if (req.method === 'DELETE') {
    res.setHeader('Set-Cookie', 'eden_access=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0');
    return res.status(200).json({ unlocked: false });
  }

  if (req.method === 'POST') {
    let body = req.body;
    if (typeof body === 'string') {
      try { body = JSON.parse(body); } catch { body = {}; }
    }
    const code = (body && typeof body.code === 'string') ? body.code.trim() : '';
    if (!code || code !== ACCESS_CODE) {
      return res.status(401).json({ unlocked: false, error: 'Invalid access code' });
    }
    const isProd = process.env.NODE_ENV === 'production' || Boolean(req.headers['x-forwarded-proto'] === 'https');
    const cookieParts = [
      `eden_access=${encodeURIComponent(makeToken())}`,
      'Path=/',
      'HttpOnly',
      'SameSite=Lax',
      'Max-Age=2592000'
    ];
    if (isProd) cookieParts.push('Secure');
    res.setHeader('Set-Cookie', cookieParts.join('; '));
    return res.status(200).json({ unlocked: true, content: PRIVATE_CONTENT });
  }

  return res.status(405).json({ error: 'Method not allowed' });
};

module.exports.isAuthorized = isAuthorized;
