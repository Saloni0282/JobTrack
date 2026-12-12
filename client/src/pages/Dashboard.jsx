import { useEffect, useState } from "react";
import { getApplications, deleteApplication } from "../services/api";
import DeleteConfirmation from "../components/DeleteConfirmation";
import ApplicationForm from "../components/ApplicationForm";

function Dashboard() {
  const [applications, setApplications] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [editingApplication, setEditingApplication] = useState(null);
  const [deletingApplication, setDeletingApplication] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
    
  const fetchApplications = async () => {
    try {
      setLoading(true);
      const response = await getApplications();
      setApplications(response.data.data);
      setError("");
    } catch (err) {
      setError("Unable to load applications.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);


const handleDelete = async () => {
    if (!deletingApplication) return;

    try {
        setDeleteLoading(true);

        await deleteApplication(deletingApplication._id);

        setDeletingApplication(null);

        await fetchApplications();
    } catch (err) {
        setError("Failed to delete application.");
    } finally {
        setDeleteLoading(false);
    }
};


  const filteredApplications = applications.filter((app) => {
    const matchesSearch =
      app.companyName.toLowerCase().includes(search.toLowerCase()) ||
      app.jobTitle.toLowerCase().includes(search.toLowerCase());

    const matchesStatus = statusFilter === "All" || app.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const countStatus = (status) =>
    applications.filter((app) => app.status === status).length;

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div>
          <h1>JobTrack</h1>
          <p>Manage your job applications in one place.</p>
        </div>

        <button onClick={() => setShowForm(true)}>+ Add Application</button>
      </header>

      <section className="stats">
        <div className="stat-card">
          <span>Total Applications</span>
          <h2>{applications.length}</h2>
        </div>

        <div className="stat-card">
          <span>Applied</span>
          <h2>{countStatus("Applied")}</h2>
        </div>

        <div className="stat-card">
          <span>Interviews</span>
          <h2>{countStatus("Interview")}</h2>
        </div>

        <div className="stat-card">
          <span>Selected</span>
          <h2>{countStatus("Selected")}</h2>
        </div>

        <div className="stat-card">
          <span>Rejected</span>
          <h2>{countStatus("Rejected")}</h2>
        </div>
      </section>

      <section className="applications-section">
        <h2>My Applications</h2>

        <div className="filters">
          <input
            type="text"
            placeholder="Search company or job title..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Statuses</option>
            <option value="Applied">Applied</option>
            <option value="Interview">Interview</option>
            <option value="Selected">Selected</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>

        {loading ? (
          <p>Loading applications...</p>
        ) : error ? (
          <p className="error-message">{error}</p>
        ) : (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Company</th>
                  <th>Position</th>
                  <th>Location</th>
                  <th>Salary</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredApplications.length === 0 ? (
                  <tr>
                    <td colSpan="6">No applications found.</td>
                  </tr>
                ) : (
                  filteredApplications.map((app) => (
                    <tr key={app._id}>
                      <td>{app.companyName}</td>
                      <td>{app.jobTitle}</td>
                      <td>{app.location || "-"}</td>
                      <td>
                        {app.salary
                          ? `₹${app.salary.toLocaleString("en-IN")}`
                          : "-"}
                      </td>
                      <td>
                        <span className={`status ${app.status.toLowerCase()}`}>
                          {app.status}
                        </span>
                      </td>
                      <td>
                        <button onClick={() => setEditingApplication(app)}>
                          Edit
                        </button>

                        <button
                          className="delete-btn"
                          onClick={() => setDeletingApplication(app)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {(showForm || editingApplication) && (
        <ApplicationForm
          application={editingApplication}
          onClose={() => {
            setShowForm(false);
            setEditingApplication(null);
          }}
          onSuccess={fetchApplications}
        />
      )}
      <DeleteConfirmation
        application={deletingApplication}
        onCancel={() => setDeletingApplication(null)}
        onConfirm={handleDelete}
        loading={deleteLoading}
      />
    </div>
  );
}

export default Dashboard;
