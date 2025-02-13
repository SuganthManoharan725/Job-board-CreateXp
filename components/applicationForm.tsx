import { useState } from "react";

const ApplicationForm = ({ jobId }: { jobId: number }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    resumeLink: "",
    coverLetter: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch("/api/applications", {
      method: "POST",
      body: JSON.stringify({ ...formData, jobId }),
      headers: {
        "Content-Type": "application/json",
      },
    });
    alert("Application submitted successfully!");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block">Name</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />
      </div>
      <div>
        <label className="block">Email</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />
      </div>
      <div>
        <label className="block">Resume Link</label>
        <input
          type="text"
          name="resumeLink"
          value={formData.resumeLink}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />
      </div>
      <div>
        <label className="block">Cover Letter</label>
        <textarea
          name="coverLetter"
          value={formData.coverLetter}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        ></textarea>
      </div>
      <button type="submit" className="w-full bg-blue-500 text-white p-2 rounded">
        Submit Application
      </button>
    </form>
  );
};

export default ApplicationForm;
