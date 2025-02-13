// lib/serveraction.ts
import { Job, Application } from './jobs';
import connectDB from './db';

// Get all Jobs
export const getJobs = async () => {
  await connectDB();
  const jobs = await Job.find().populate('company_id', 'name');
  console.log("Fetched jobs from DB:", jobs); 
  return jobs;
};

// Get Job by ID
export const getJobById = async (id: string) => {
  await connectDB();
  const job = await Job.findById(id).populate('company_id', 'name');
  return job;
};

// Create a new Job
export const postJob = async (jobData: { title: string, description: string, location: string, salary: string, company_id: string }) => {
  await connectDB();
  const job = new Job(jobData);
  await job.save();
  return job;
};

// Submit a job Application
export const postApplication = async (applicationData: { job_id: string, candidate_name: string, cover_letter: string, resume_url: string }) => {
  await connectDB(); // Make sure the database is connected
  const application = new Application(applicationData); // Create new application
  await application.save(); // Save to the database
  return application; // Return the created application
};


export const getApplicationsByJobId = async (jobId: string) => {
  try {
    const applications = await Application.find({ job_id: jobId }) // Fetch applications by job ID
      .populate('candidate_id', 'name email') // You can populate other fields if necessary
      .exec();
    return applications; // Return the applications
  } catch (error) {
    console.error('Error fetching applications:', error);
    throw new Error('Database error');
  }
};