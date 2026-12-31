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
        'Built custom web experiences for enterprise clients with multi-million monthly traffic using JavaScript, HTML, CSS, and jQuery.',
        'Created Node.js data and user-tracking applications along with custom data mappers.',
        'First engineer in Qubit’s West Coast office; hired, led, and mentored engineers while collaborating with remote teams in London and New York.',
        'Delivered technical presentations nationwide to prospective Qubit customers and partner engineering teams.'
      ]
    },
    wolves: {
      subtitle: '',
      bullets: [
        'Organized and executed concerts and live events, and booked and participated in 25+ national tours.',
        'Negotiated album contracts between bands and record labels.',
        'Developed and led brand recognition and concert advertising campaigns.',
        'Built a national network of bookers, promoters, bands, bar managers, and club owners from scratch.',
        'Contract Engineer: built websites and custom web applications for small businesses and independent clients while transitioning full-time into software engineering.'
      ]
    }
  },
  faqItems: [
    {
      question: 'How has AI changed the way you work?',
      answer: `I've shifted from spending most of my time writing and debugging code to reviewing, directing, and orchestrating AI-generated work. I spend more time thinking about architecture, writing and reviewing technical specs, challenging assumptions, and ensuring that all the pieces of a system fit together. The increase in leverage is enormous: features that might have taken me an entire quarter two years ago can now be developed and deployed in a couple of weeks.

Having AI as a private tutor has also allowed me to expand into areas like database architecture, infrastructure, and security that previously would have required considerably more ramp-up time.

I'm also spending more time building the guardrails and workflows that allow others to work independently. For example, I taught our designer the Git/GitHub workflow so they could own and deploy our static marketing site without needing engineering oversight.

I'm an enthusiastic adopter of AI, but I'm deliberate about where I draw the line. I review the code that gets merged, don't give agents direct database write or SQL execution access, and don't delegate personal communication to agents. I embrace automation but do not abdicate responsibility. If something breaks, I cannot blame my agent.`
    },
    {
      question: 'What have you been working on lately?',
      answer: `Over the last six months, I've owned a number of substantial projects. Two examples, Activities and the Teen Wall, represent roughly 20% of my work during that time.

Both are part of a larger effort to improve teen retention. Our data shows that teens who onboard while a mentor is online are three times more likely to stay through their first seven days, and that teens who send at least five messages during that first week are much more likely to remain active after 30 days. These insights have shaped our product strategy: helping teens establish an early connection with their mentor, giving them reasons to return, and making those interactions more meaningful.

Activities give teens and mentors a structured way to get to know each other through increasingly personal questions and answers. The Teen Wall gives teens something to engage with between conversations while giving mentors insight into their interests and a natural starting point for future conversations. Teens can personalize their walls with stickers, photos, music, books, and movies, with much of that content integrated through third-party APIs.

The engineering spans the full stack. I built backend APIs, added new database tables and extended existing ones, and implemented server-sent events to synchronize the Teen Wall between the mobile app and mentor web dashboard in real time. The Teen Wall is built as a web experience embedded in the React Native app, allowing us to share the exact same components across mobile and web while maintaining consistency between two different technology stacks. This introduces additional considerations around WebView communication, performance, and state synchronization. I also designed a system for mentors to identify new activity across as many as 60 teens they support, and built a flexible framework for introducing and releasing new activities over time.

My focus extends beyond delivering individual features. I look at the broader product goals, future-proof our implementations, use data to understand user behavior, and connect product decisions with the engineering systems needed to achieve measurable outcomes.`
    },
    {
      question: 'What are you looking for in your next role?',
      answer: `I'm looking for a role where I can have a meaningful impact on the product and the business. I'm a builder, and I work best in small, agile teams with ambitious goals, a high degree of autonomy, and a shared sense of ownership.

I enjoy building products end to end, not just implementing isolated features or working through a backlog of tickets. I want to understand the business, contribute to product direction, make technical decisions, and take responsibility for getting things shipped. I particularly enjoy startup environments where the work has a direct impact on the company's success and everyone has skin in the game.

I also value the responsibility that comes with ownership. In my current role, I independently manage our Apple and Google Play developer accounts, handle deployments and app releases, and make decisions about when changes are ready to ship. I like having that level of responsibility and staying close to everything that goes into production.

Ultimately, I'm looking for a team that wants to build something meaningful, moves quickly, trusts its engineers, and gives them the ownership to make a difference.`
    },
    {
      question: 'Would you be willing to relocate or work in-office?',
      answer: `It depends on the opportunity. I've been location-independent since well before the pandemic, and I wouldn't want my preferred working arrangement to stand in the way of being part of something exciting.

I've worked extremely well with distributed teams throughout my career. Every position I've held has required me to work across coasts or internationally, at least part of the time. Those experiences have shaped how I approach work: prioritizing communication, ownership, and results over hours logged or physical presence.

Even though I don't live in New York, my current role has taken me there multiple times this year, sometimes for weeks at a time, working shoulder to shoulder with my team and grinding through big projects. I spend much of the year working from my apartment in Italy, and I also have a home base in the Bay Area. I'm happy to travel and spend extended periods working alongside the team when it makes sense.

Ultimately, I care about what we're building and what we accomplish. I'm willing to put in the blood, sweat, and tears to make something successful. I want to work somewhere that values that kind of commitment, trusts people to get the job done, and measures them by their contributions rather than where they sit.

The short answer is: let's talk about it.`
    },
    {
      question: 'What is your compensation range?',
      answer: `I'm looking for compensation that reflects my experience and the value I bring, but I'm not particularly interested in optimizing for salary alone. The team, product, opportunity for ownership, and potential upside all factor into the equation. I'm open to different compensation structures, particularly when there's meaningful equity and an opportunity to build something significant. I wouldn't let a difference in compensation stand in the way of being part of something really exciting.

I'm thoughtful about the overall compensation and lifestyle tradeoffs, but there's no single number that makes or breaks an opportunity.`
    },
    {
      question: 'Are you authorized to work in the U.S.?',
      answer: 'Yes, I currently hold a U.S. passport and an Italian passport and I am eligible to work in the U.S. and the E.U.'
    }
  ],
  projectDemos: [
    {
      title: 'Project Demos & Walkthroughs',
      caption: 'Coming soon'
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
