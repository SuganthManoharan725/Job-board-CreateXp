import Image from "next/image";
import Link from "next/link"; // Use Link for Next.js routing

export default function Home() {
  return (
    <div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)] bg-gray-50">

      {/* Quick Links Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 w-full max-w-4xl">
        <Link
          href="/candidate/jobs"
          className="bg-blue-600 text-white p-6 rounded-lg shadow-md hover:bg-blue-700 transition duration-300 text-center font-semibold"
        >
          Candidate Jobs
        </Link>

        <Link
          href="/company/jobs"
          className="bg-green-600 text-white p-6 rounded-lg shadow-md hover:bg-green-700 transition duration-300 text-center font-semibold"
        >
          Company Jobs
        </Link>

        <Link
          href="/company/jobs/new"
          className="bg-green-600 text-white p-6 rounded-lg shadow-md hover:bg-green-700 transition duration-300 text-center font-semibold"
        >
          New Job Listing
        </Link>

      </div>

      {/* Footer Section (Optional) */}
      <footer className="text-center mt-12 text-gray-500">
        <p>&copy; 2025 Your Company Name. All Rights Reserved.</p>
      </footer>
    </div>
  );
}
