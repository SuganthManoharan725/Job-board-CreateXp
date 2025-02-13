"use client";
import { useEffect, useState } from 'react';
import JobCard from '../../../components/jobCard';

export default function JobList() {
  const [jobs, setJobs] = useState([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/jobs')
      .then((res) => res.json())
      .then((data) => {
        setJobs(data);
      })
      .catch((err) => {
        console.error('Error fetching jobs:', err);
        setError('Could not fetch jobs');
      });
  }, []);

  if (error) {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-100">
        <div className="text-red-500 text-lg font-semibold">
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-6">
      <h2 className="text-3xl font-semibold text-gray-800 mb-6">Job Listings</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {jobs.length === 0 ? (
          <div className="col-span-full text-center text-xl text-gray-500">
            No job posts available.
          </div>
        ) : (
          jobs.map((job, index) => (
            <JobCard key={index} job={job} />
          ))
        )}
      </div>
    </div>
  );
}
