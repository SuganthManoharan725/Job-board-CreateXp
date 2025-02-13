// pages/api/jobs/[id]/applications.ts

import { NextApiRequest, NextApiResponse } from 'next';
import { getApplicationsByJobId } from '@/lib/serveraction';  // Ensure that function is correctly implemented

// Handler for applications related to a specific job ID
export async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { id } = req.query; // Extract job ID from the URL query

  if (req.method === 'GET') {
    try {
      // Fetch applications for the job using the provided ID
      const applications = await getApplicationsByJobId(id as string);
       console.log("Getting jobs list",applications)
      // If no applications are found, return a 404 response
      if (!applications || applications.length === 0) {
        return res.status(404).json({ error: 'No applications found for this job' });
      }

      // Return the applications data in the response
      return res.status(200).json(applications);
    } catch (error) {
      console.error('Error fetching applications for job:', error);
      return res.status(500).json({ error: 'Internal Server Error' });
    }
  } else {
    // Return 405 (Method Not Allowed) for other HTTP methods
    res.status(405).json({ error: 'Method Not Allowed' });
  }
}

export default handler;
