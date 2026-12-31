
function PriorityBadge({ priority }) {
  let className = "";

  if (priority === "High") {
    className = "priority-high";
  } else if (priority === "Medium") {
    className = "priority-medium";
  } else if (priority === "Low") {
    className = "priority-low";
  }

  return (
    <span className={`priority-badge ${className}`}>
      {priority}
    </span>
  );
}

export default PriorityBadge;
