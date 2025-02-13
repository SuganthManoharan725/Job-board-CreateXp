"use client";
import { useState } from 'react';
import { useParams } from 'next/navigation';

const JobApplicationForm = () => {
  const params = useParams(); // Extract `id` from params
  const id = params?.id; // Extract the job ID

  const [formData, setFormData] = useState({
    candidate_name: '',
    cover_letter: '',
    resume_url: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false); // State to track submission status
  const [error, setError] = useState<string | null>(null);

  // Handle input changes for form fields
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Set submitting to true when the form starts submitting
    setIsSubmitting(true);
    setError(null); // Reset any previous error

    try {
      // Submit form data to the API endpoint
      const response = await fetch(`/api/applications`, {
        method: 'POST',
        body: JSON.stringify({
          job_id: id,
          ...formData
        }),
        headers: {
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error('Failed to submit application');
      }

      // Handle success response
      console.log('Application submitted successfully');
    } catch (err) {
      // Handle error during submission
      setError('Error while submitting application');
      console.error(err);
    } finally {
      // Reset submitting state
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl mx-auto p-6 bg-white shadow-md rounded-lg">
      <h1 className="text-3xl font-semibold text-gray-800">Job Application</h1>
      
      <div className="mt-4">
        <label htmlFor="candidate_name" className="block text-gray-700">Candidate Name</label>
        <input
          type="text"
          id="candidate_name"
          name="candidate_name"
          value={formData.candidate_name}
          onChange={handleInputChange}
          className="border p-3 w-full mt-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
      </div>

      <div className="mt-4">
        <label htmlFor="cover_letter" className="block text-gray-700">Cover Letter</label>
        <textarea
          id="cover_letter"
          name="cover_letter"
          value={formData.cover_letter}
          onChange={handleInputChange}
          className="border p-3 w-full mt-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          rows={4}
          required
        />
      </div>

      <div className="mt-4">
        <label htmlFor="resume_url" className="block text-gray-700">Resume URL</label>
        <input
          type="url"
          id="resume_url"
          name="resume_url"
          value={formData.resume_url}
          onChange={handleInputChange}
          className="border p-3 w-full mt-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
      </div>

      <button 
        type="submit" 
        disabled={isSubmitting} 
        className="mt-6 p-3 bg-blue-600 text-white w-full rounded-lg shadow-md hover:bg-blue-700 transition duration-300"
      >
        {isSubmitting ? 'Submitting...' : 'Submit Application'}
      </button>

      {error && <p className="text-red-500 mt-4">{error}</p>}
    </form>
  );
};

export default JobApplicationForm;
