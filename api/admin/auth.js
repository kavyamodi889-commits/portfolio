import crypto from 'node:crypto';

function signToken(email, secret) {
  const payload = Buffer.from(JSON.stringify({ email, exp: Date.now() + 86_400_000 })).toString('base64url');
  const sig = crypto.createHmac('sha256', secret).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

export function verifyAdminCookie(req) {
  const secret = process.env.JWT_SECRET;
  if (!secret) return null;
  const cookieHeader = req.headers.cookie || '';
  const match = cookieHeader.match(/km_admin=([^;]+)/);
  if (!match) return null;
  const [payload, sig] = match[1].split('.');
  if (!payload || !sig) return null;
  const expected = crypto.createHmac('sha256', secret).update(payload).digest('base64url');
  if (sig !== expected) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    if (data.exp < Date.now()) return null;
    return data;
  } catch {
    return null;
  }
}

export default function handler(req, res) {
  if (req.method === 'GET') {
    const admin = verifyAdminCookie(req);
    if (!admin) return res.status(401).json({ success: false, message: 'Unauthorized' });
    return res.status(200).json({ success: true, admin });
  }

  if (req.method === 'DELETE') {
    res.setHeader('Set-Cookie', 'km_admin=; HttpOnly; Path=/; Max-Age=0; SameSite=Lax');
    return res.status(200).json({ success: true, message: 'Signed out' });
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method not allowed' });
  }

  const adminEmail = process.env.ADMIN_EMAIL;
  const adminPassword = process.env.ADMIN_PASSWORD;
  const secret = process.env.JWT_SECRET;

  if (!adminEmail || !adminPassword || !secret) {
    return res.status(503).json({
      success: false,
      message: 'Admin credentials not configured in environment variables.',
    });
  }

  const { email, password } = req.body || {};
  if (email !== adminEmail || password !== adminPassword) {
    return res.status(401).json({ success: false, message: 'Invalid administrator credentials' });
  }

  const token = signToken(email, secret);
  const secureFlag = process.env.NODE_ENV === 'production' ? '; Secure' : '';
  res.setHeader('Set-Cookie', `km_admin=${token}; HttpOnly; Path=/; Max-Age=86400; SameSite=Lax${secureFlag}`);
  return res.status(200).json({ success: true, message: 'Authenticated', admin: { email } });
}
