import Link from 'next/link';

export default function JobCard({ job }: { job: any }) {
  return (
    <div className="border rounded-lg p-4">
      <h2 className="text-xl font-bold">{job.title}</h2>
      <p>{job.location}</p>
      <Link href={`/candidate/jobs/${job._id}`} className="text-blue-600">View Details</Link>
    </div>
  );
}
