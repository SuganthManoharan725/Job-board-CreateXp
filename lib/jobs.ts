// lib/jobs.ts
import mongoose from 'mongoose';

const jobSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    location: { type: String, required: true },
    salary: { type: String, required: true },
    company_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Company', required: true },
  },
  { timestamps: true }
);

// Explicitly specify collection name as 'Roles'
const Job = mongoose.models.Job || mongoose.model('Job', jobSchema, 'Roles'); // 'Roles' is the collection name

// Application Schema
const applicationSchema = new mongoose.Schema(
  {
    job_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Job', required: true },
    candidate_name: { type: String, required: true },
    candidate_email: { type: String, required: true },
    cover_letter: { type: String, required: true },
    resume_url: { type: String, required: true },
  },
  { timestamps: true }
);

const Application = mongoose.models.Application || mongoose.model('Application', applicationSchema);

// Exporting Models
export { Job, Application };
