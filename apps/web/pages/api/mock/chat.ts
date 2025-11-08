export default async function handler(req, res) {
  if (req.method === 'POST') {
    const { message } = req.body;
    return res.status(200).json({
      reply: Mock mentor reply to: "" — be consistent and try one micro-action today.,
    });
  }
  res.status(405).json({ error: 'Method not allowed' });
}
