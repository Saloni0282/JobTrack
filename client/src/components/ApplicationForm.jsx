import { useState } from "react";
import { createApplication, updateApplication } from "../services/api";                             
function ApplicationForm({ onClose, onSuccess, application = null }) {
    const [formData, setFormData] = useState({
    companyName: application?.companyName || "",
    jobTitle: application?.jobTitle || "",
    location: application?.location || "",
    salary: application?.salary ?? "",
    jobType: application?.jobType || "Full-time",
    status: application?.status || "Applied",
    notes: application?.notes || "",
    });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };


const handleSubmit = async (e) => {
  e.preventDefault();
  setError("");

  if (!formData.companyName.trim() || !formData.jobTitle.trim()) {
    setError("Company name and job title are required");
    return;
  }

  try {
    setLoading(true);

    const payload = {
      ...formData,
      salary: formData.salary === "" ? 0 : Number(formData.salary),
    };

    if (application) {
      await updateApplication(application._id, payload);
    } else {
      await createApplication(payload);
    }

    onSuccess();
    onClose();
  } catch (err) {
    setError(err.response?.data?.message || "Failed to save application");
  } finally {
    setLoading(false);
  }
};


  

  return (
    <div className="modal-overlay">
      <div className="application-modal">
        <div className="modal-header">
          <h2>
            {application ? "Edit Job Application" : "Add Job Application"}
          </h2>
          <button type="button" onClick={onClose}>
            ×
          </button>
        </div>

        {error && <p className="error-message">{error}</p>}

        <form onSubmit={handleSubmit}>
          <label>Company Name *</label>
          <input
            name="companyName"
            value={formData.companyName}
            onChange={handleChange}
            placeholder="e.g. Infosys"
            required
          />

          <label>Job Title *</label>
          <input
            name="jobTitle"
            value={formData.jobTitle}
            onChange={handleChange}
            placeholder="e.g. Python Developer"
            required
          />

          <label>Location</label>
          <input
            name="location"
            value={formData.location}
            onChange={handleChange}
            placeholder="e.g. Pune"
          />

          <label>Salary (Annual)</label>
          <input
            type="number"
            name="salary"
            min="0"
            value={formData.salary}
            onChange={handleChange}
            placeholder="e.g. 600000"
          />

          <label>Job Type</label>
          <select
            name="jobType"
            value={formData.jobType}
            onChange={handleChange}
          >
            <option>Full-time</option>
            <option>Part-time</option>
            <option>Contract</option>
            <option>Internship</option>
          </select>

          <label>Application Status</label>
          <select name="status" value={formData.status} onChange={handleChange}>
            <option>Applied</option>
            <option>Interview</option>
            <option>Selected</option>
            <option>Rejected</option>
          </select>

          <label>Notes</label>
          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            placeholder="Add additional details..."
          />

          <div className="form-actions">
            <button type="button" onClick={onClose} className="cancel-btn">
              Cancel
            </button>

            <button type="submit" disabled={loading}>
              {loading
                ? "Saving..."
                : application
                  ? "Update Application"
                  : "Save Application"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ApplicationForm;
