
function DashboardSummary({ bugs }) {

  const totalBugs = bugs.length;

  const completedBugs = bugs.filter(
    (bug) => bug.status === "Completed"
  ).length;

  const progressBugs = bugs.filter(
    (bug) => bug.status === "In Progress"
  ).length;

  const pendingBugs = bugs.filter(
    (bug) => bug.status === "Pending"
  ).length;

  return (
    <div className="summary-container">

      <div className="summary-card total-card">
        <h3>Total Bugs</h3>
        <h2>{totalBugs}</h2>
        <p>All reported issues</p>
      </div>

      <div className="summary-card completed-card">
        <h3>Completed</h3>
        <h2>{completedBugs}</h2>
        <p>Successfully resolved</p>
      </div>

      <div className="summary-card progress-card">
        <h3>In Progress</h3>
        <h2>{progressBugs}</h2>
        <p>Currently working</p>
      </div>

      <div className="summary-card pending-card">
        <h3>Pending</h3>
        <h2>{pendingBugs}</h2>
        <p>Waiting for action</p>
      </div>

    </div>
  );
}

export default DashboardSummary;
