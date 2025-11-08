import type { NextApiRequest, NextApiResponse } from 'next';
import axios from 'axios';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).send({ error: 'Method not allowed' });

  const { prompt, opts } = req.body || {};
  const RUNPOD_URL = process.env.RUNPOD_URL;

  if (!RUNPOD_URL) return res.status(500).send({ error: 'RunPod URL not configured' });

  try {
    const response = await axios.post(RUNPOD_URL, { input: prompt, opts });
    return res.status(200).json(response.data);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'RunPod error' });
  }
}
