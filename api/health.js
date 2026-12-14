export default function handler(_req, res) {
  return res.status(200).json({
    success: true,
    service: 'KAVYA OS API',
    timestamp: new Date().toISOString(),
    features: {
      llmConfigured: Boolean(process.env.GEMINI_API_KEY || process.env.OPENAI_API_KEY),
      databaseConfigured: Boolean(process.env.DATABASE_URL),
    },
  });
}
