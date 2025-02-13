"use client";
import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation'; // Correct import for app directory

const JobApplications = () => {
  const [applications, setApplications] = useState<any[]>([]); // Array to store applications
  const [loading, setLoading] = useState(true); // Loading state
  const [error, setError] = useState<string | null>(null); // Error handling state
  const params = useParams(); // Extract `id` from params
  const id = params?.id; // Extract the job ID

  useEffect(() => {
    if (!id) {
      setError('Application ID is missing');
      setLoading(false);
      return;
    }

    // Frontend code in your JobApplications component
    const fetchApplications = async () => {
      try {
        const response = await fetch(`/api/jobs/${id}/applications`); // Make sure this URL is correct
        if (!response.ok) {
          throw new Error('Failed to fetch applications');
        }
        const data = await response.json();
        setApplications(data);
        console.log(data);
      } catch (err) {
        setError('Failed to load applications');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchApplications();
  }, [id]);

  if (loading) {
    return <div>Loading applications...</div>;
  }

  if (error) {
    return <div>{error}</div>;
  }

  if (!applications || applications.length === 0) {
    return <div>No applications found for this job.</div>;
  }

  // Assuming we are displaying the first application only
  const application = applications[0];  // Just take the first application or display a specific one

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Job Applications</h1>
      <div className="mt-6 border-b py-4">
        <p className="font-bold">Candidate: {application.candidate_name}</p> {/* Correct property */}
        <p>Cover Letter: {application.cover_letter}</p> {/* Correct property */}
      </div>
    </div>
  );
};

export default JobApplications;
