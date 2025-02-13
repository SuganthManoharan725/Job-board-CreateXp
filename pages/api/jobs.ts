// pages/api/jobs.ts
import { NextApiRequest, NextApiResponse } from 'next';
import { getJobs, postJob } from '@/lib/serveraction';

export async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    if (req.method === 'GET') {
      const jobs = await getJobs(); // Fetch all jobs
       console.log("Fetched jobs:", jobs);  
      res.status(200).json(jobs);
    } else if (req.method === 'POST') {
      const { title, description, location, salary, company_id } = req.body;
      const newJob = await postJob({ title, description, location, salary, company_id }); // Create new job
      res.status(201).json(newJob);
    } else {
      res.status(405).json({ error: 'Method Not Allowed' });
    }
  } catch (error) {
    console.error('Error handling jobs:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
}

export default handler;
