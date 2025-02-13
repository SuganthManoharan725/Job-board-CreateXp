// pages/company/jobs/page.tsx
"use client"
import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation'; // Correct import for app directory
import Link from 'next/link';

const CompanyJobs = () => {
  const [jobs, setJobs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const params = useParams(); // Extract `id` from params
  const id = params?.id; // Extract the job ID

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await fetch('/api/jobs');
        if (!response.ok) {
          throw new Error('Failed to fetch jobs');
        }
        const data = await response.json();
        setJobs(data);
      } catch (err) {
        setError('Failed to load jobs');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);


  if (loading) {
    return <div>Loading jobs...</div>;
  }

  if (error) {
    return <div>{error}</div>;
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Company Jobs</h1>
      <Link href={'/company/jobs/new'}>
             Post New Job
      </Link>
      <ul className="mt-6">
        {jobs.map((job) => (
          <li key={job._id} className="border-b py-4">
            <h2 className="text-lg font-bold">{job.title}</h2>
            <p>{job.location}</p>
            <p>{job.salary}</p>
            <a
              href={`/company/jobs/${job._id}/applications`}
              className="text-blue-500"
            >
              View Applications
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CompanyJobs;
