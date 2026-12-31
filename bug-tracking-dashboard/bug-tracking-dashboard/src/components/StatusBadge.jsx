
function StatusBadge({ status }) {
  let className = "";

  if (status === "Completed") {
    className = "status-completed";
  } else if (status === "In Progress") {
    className = "status-progress";
  } else if (status === "Pending") {
    className = "status-pending";
  }

  return (
    <span className={`status-badge ${className}`}>
      {status}
    </span>
  );
}

export default StatusBadge;
