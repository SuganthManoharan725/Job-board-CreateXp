// pages/api/applications.ts
import { NextApiRequest, NextApiResponse } from 'next';
import { postApplication } from '@/lib/serveraction'; // Import your postApplication function

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'POST') {
    const { job_id, candidate_name, cover_letter, resume_url } = req.body;

    if (!job_id || !candidate_name || !cover_letter || !resume_url) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    try {
      const application = await postApplication({
        job_id,
        candidate_name,
        cover_letter,
        resume_url,
      });

      return res.status(201).json(application); // Return the application that was created
    } catch (error) {
      console.error('Error submitting application:', error);
      return res.status(500).json({ error: 'Internal Server Error' });
    }
  } else {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }
}
