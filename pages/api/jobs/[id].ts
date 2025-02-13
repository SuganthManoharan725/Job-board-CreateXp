// pages/api/jobs/[id].ts
import { NextApiRequest, NextApiResponse } from 'next';
import { getJobById } from '@/lib/serveraction'; // Add this function to fetch a job by its ID

export async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { id } = req.query; // Get job ID from query params

  if (req.method === 'GET') {
    try {
      const job = await getJobById(id as string); // Fetch the job by ID
      if (!job) {
        return res.status(404).json({ error: 'Job not found' });
      }
      return res.status(200).json(job);
    } catch (error) {
      console.error('Error fetching job:', error);
      return res.status(500).json({ error: 'Internal Server Error' });
    }
  } else {
    res.status(405).json({ error: 'Method Not Allowed' }); // Handle other methods
  }
}

export default handler;
