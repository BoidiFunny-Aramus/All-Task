
import BugCard from "./BugCard";

function BugList({ bugs }) {
  return (
    <div className="bug-list">

      {bugs.map((bug) => (
        <BugCard
          key={bug.id}
          bug={bug}
        />
      ))}

    </div>
  );
}

export default BugList;
