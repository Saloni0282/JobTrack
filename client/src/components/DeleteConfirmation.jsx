function DeleteConfirmation({ application, onCancel, onConfirm, loading }) {
  if (!application) return null;

  return (
    <div className="modal-overlay">
      <div className="delete-modal">
        <div className="delete-icon">!</div>

        <h2>Delete Application?</h2>

        <p>
          Are you sure you want to delete your application at{" "}
          <strong>{application.companyName}</strong>?
        </p>

        <p>This action cannot be undone.</p>

        <div className="delete-actions">
          <button onClick={onCancel} disabled={loading}>
            Cancel
          </button>

          <button
            className="confirm-delete-btn"
            onClick={onConfirm}
            disabled={loading}
          >
            {loading ? "Deleting..." : "Yes, Delete"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default DeleteConfirmation;
