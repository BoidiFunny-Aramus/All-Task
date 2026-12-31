
import PriorityBadge from "./PriorityBadge";
import StatusBadge from "./StatusBadge";

function BugCard({ bug }) {
  return (
    <div className="bug-card">

      <div className="bug-header">
        <span className="bug-id">{bug.id}</span>

        <PriorityBadge priority={bug.priority} />
      </div>

      <h3>{bug.title}</h3>

      <p className="bug-description">
        {bug.description}
      </p>

      <div className="bug-details">
        <p>
          <strong>Project:</strong> {bug.project}
        </p>

        <p>
          <strong>Developer:</strong> {bug.developer}
        </p>

        <p>
          <strong>Reported Date:</strong> {bug.reportedDate}
        </p>
      </div>

      <div className="bug-status">
        <StatusBadge status={bug.status} />
      </div>

    </div>
  );
}

export default BugCard;
