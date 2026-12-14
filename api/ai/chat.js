import {
  profile,
  skills,
  projects,
  education,
  experience,
  certifications,
  achievements,
  languages,
} from '../src/data/portfolioData.js';

const rateBucket = new Map();

function checkRateLimit(ip) {
  const now = Date.now();
  const windowMs = 60_000;
  const entry = rateBucket.get(ip) || { count: 0, resetAt: now + windowMs };
  if (now > entry.resetAt) {
    entry.count = 0;
    entry.resetAt = now + windowMs;
  }
  entry.count += 1;
  rateBucket.set(ip, entry);
  return entry.count <= 25;
}

function retrieveVerifiedContext(query) {
  const q = query.toLowerCase();
  const matchedProjects = projects.filter((p) => {
    const hay = `${p.title} ${p.shortDescription} ${p.category} ${p.tech.join(' ')}`.toLowerCase();
    return q.split(/\s+/).some((w) => w.length > 2 && hay.includes(w));
  });

  return {
    profile: {
      name: profile.name,
      headline: profile.headline,
      location: profile.location,
      email: profile.email,
      github: profile.github,
      linkedin: profile.linkedin,
      website: profile.website,
    },
    education,
    experience,
    skills,
    certifications,
    achievements,
    languages,
    projects: (matchedProjects.length ? matchedProjects : projects.slice(0, 6)).map((p) => ({
      title: p.title,
      shortDescription: p.shortDescription,
      tech: p.tech,
      github: p.github,
      live: p.live,
      year: p.year,
    })),
  };
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method not allowed' });
  }

  const ip = req.headers['x-forwarded-for'] || req.socket?.remoteAddress || 'local';
  if (!checkRateLimit(String(ip))) {
    return res.status(429).json({ success: false, message: 'Rate limit exceeded. Please wait a minute.' });
  }

  const { message, language = 'en', history = [] } = req.body || {};
  if (!message || typeof message !== 'string' || message.trim().length > 1000) {
    return res.status(400).json({ success: false, message: 'Valid message (1-1000 chars) is required' });
  }

  const context = retrieveVerifiedContext(message);
  const systemPrompt = [
    'You are KAVYA AI, the official personal assistant for Kavya Modi (KAVYA OS).',
    'ONLY use the verified JSON context provided below. NEVER invent projects, dates, credentials, or URLs.',
    'If information is not in the context, state clearly that it is not available.',
    `Respond in language code: ${language} (en=English, hi=Hindi, gu=Gujarati).`,
    `VERIFIED_CONTEXT: ${JSON.stringify(context)}`,
  ].join('\n');

  // 1. Gemini Server-Side LLM if configured
  if (process.env.GEMINI_API_KEY) {
    try {
      const apiRes = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: systemPrompt }] },
            contents: [
              ...history.slice(-6).map((h) => ({
                role: h.sender === 'user' ? 'user' : 'model',
                parts: [{ text: String(h.text || '') }],
              })),
              { role: 'user', parts: [{ text: message }] },
            ],
          }),
        }
      );
      const data = await apiRes.json();
      const replyText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (replyText) {
        return res.status(200).json({ success: true, mode: 'gemini-rag', reply: replyText, matchedProjects: context.projects.slice(0, 3) });
      }
    } catch {
      // Fall through to deterministic RAG synthesis
    }
  }

  // 2. OpenAI Server-Side LLM if configured
  if (process.env.OPENAI_API_KEY) {
    try {
      const apiRes = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [
            { role: 'system', content: systemPrompt },
            ...history.slice(-6).map((h) => ({
              role: h.sender === 'user' ? 'user' : 'assistant',
              content: String(h.text || ''),
            })),
            { role: 'user', content: message },
          ],
        }),
      });
      const data = await apiRes.json();
      const replyText = data?.choices?.[0]?.message?.content;
      if (replyText) {
        return res.status(200).json({ success: true, mode: 'openai-rag', reply: replyText, matchedProjects: context.projects.slice(0, 3) });
      }
    } catch {
      // Fall through to deterministic RAG synthesis
    }
  }

  // 3. Deterministic Verified RAG Fallback (zero hallucination)
  return res.status(200).json({
    success: true,
    mode: 'rag-verified-fallback',
    matchedProjects: context.projects.slice(0, 3),
    reply: null,
  });
}
