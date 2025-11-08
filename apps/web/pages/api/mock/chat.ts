import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'POST') {
    const { message } = req.body as { message?: string };
    return res.status(200).json({
      reply: `Mock mentor reply to: "${message ?? ''}" — be consistent and try one micro-action today.`,
    });
  }
  res.status(405).json({ error: 'Method not allowed' });
}
