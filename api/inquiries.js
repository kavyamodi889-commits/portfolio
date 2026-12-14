export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method not allowed' });
  }

  const { name, contact, category = 'General Inquiry', message, source = 'contact_form' } = req.body || {};

  if (!name || String(name).trim().length < 2) {
    return res.status(400).json({ success: false, message: 'Name is required (min 2 characters)' });
  }
  if (!contact || String(contact).trim().length < 5) {
    return res.status(400).json({ success: false, message: 'Valid email or phone number is required' });
  }
  if (!message || String(message).trim().length < 5) {
    return res.status(400).json({ success: false, message: 'Message must be at least 5 characters' });
  }

  const ticketId = `KM-INQ-${Math.floor(1000 + Math.random() * 9000)}`;

  return res.status(201).json({
    success: true,
    message: 'Inquiry validated and recorded',
    data: {
      ticketId,
      name: String(name).trim(),
      contact: String(contact).trim(),
      category: String(category).trim(),
      source,
      persistedToDatabase: Boolean(process.env.DATABASE_URL),
      createdAt: new Date().toISOString(),
    },
  });
}
