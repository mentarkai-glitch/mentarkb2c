import type { NextApiRequest, NextApiResponse } from 'next';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'POST') {
    const { answers } = req.body || {};
    return res.status(200).json({
      profileSummary: {
        type: 'Visionary Thinker',
        strengths: ['pattern', 'strategy'],
        growthAreas: ['consistency'],
      },
      profileId: 'mock_profile_1',
      arkPreview: [
        { arkId: 'career_ark_1', title: 'Career Clarity ARK', preview: '5 step plan to find direction' },
        { arkId: 'learning_ark_1', title: 'Learning Discipline ARK', preview: 'Daily 20-min study plan' },
      ],
    });
  }
  res.status(405).json({ error: 'Method not allowed' });
}
