"use client"; // Marking this as a client component

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation'; // Correct import for app directory

const JobDetails = () => {
  const [job, setJob] = useState<any | null>(null); // State to store job details
  const [loading, setLoading] = useState(true); // Loading state
  const [error, setError] = useState<string | null>(null); // Error handling state
  const params = useParams(); // Extract `id` from params
  const id = params?.id; // Extract the job ID

  useEffect(() => {
    if (!id) {
      setError('Job ID is missing');
      setLoading(false);
      return;
    }

    const fetchJobDetails = async () => {
      try {
        const response = await fetch(`/api/jobs/${id}`); // Fetch specific job details
        if (!response.ok) {
          throw new Error('Failed to fetch job details');
        }

        const data = await response.json();
        setJob(data); // Set job data to state
      } catch (err) {
        setError('Failed to load job details');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchJobDetails();
  }, [id]); // Re-run the effect if the `id` changes

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-100">
        <div className="text-blue-500 font-semibold text-xl">Loading job details...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-red-500 text-center p-4 bg-red-50 border border-red-200 rounded-md">
        {error}
      </div>
    );
  }

  if (!job) {
    return (
      <div className="text-center text-xl text-gray-600 mt-8">
        Job not found.
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white shadow-md rounded-lg">
      <h1 className="text-3xl font-bold text-gray-800">{job.title}</h1>
      <p className="mt-4 text-lg text-gray-700">{job.description}</p>
      <div className="mt-4 text-gray-600">
        <p><span className="font-semibold">Location:</span> {job.location}</p>
        <p><span className="font-semibold">Salary:</span> {job.salary}</p>
      </div>

      <div className="mt-6 text-center">
        <a
          href={`/candidate/apply/${job._id}`}
          className="bg-blue-600 text-white px-8 py-3 rounded-lg shadow-lg hover:bg-blue-700 transition duration-300"
        >
          Apply Now
        </a>
      </div>
    </div>
  );
};

export default JobDetails;
