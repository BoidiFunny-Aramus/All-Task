
import bugs from "./data/bugs";

import DashboardSummary from "./components/DashboardSummary";
import BugList from "./components/BugList";

import "./App.css";

function App() {
  return (
    <div className="app">
      <aside className="sidebar">
        <h2 className="logo">BugTracker</h2>
        <nav>
          <a className="active" href="#dashboard">
            Dashboard
          </a>
          <a href="#issues">
            All Issues
          </a>
          <a href="#projects">
            Projects
          </a>
          <a href="#developers">
            Developers
          </a>
        </nav>
        <div className="sidebar-footer">
          <p>IT Project Management</p>
          <small>Bug Tracking System</small>
        </div>
      </aside>
      <main className="main-content" id="dashboard">
        <header className="page-header">
          <div>
            <h1>Bug Tracking Dashboard</h1>
            <p>
              Welcome back! Here's your project issue overview.
            </p>
          </div>
          <div className="user-profile">
            <span>Admin</span>
            <div className="avatar">A</div>
          </div>
        </header>
        <section>
          <DashboardSummary bugs={bugs} />
        </section>
        <section id="issues" className="issues-section">
          <div className="section-header">
            <div>
              <h2>All Reported Bugs</h2>
              <p>Track and manage your reported issues.</p>
            </div>
            <span className="issue-count">
              {bugs.length} Issues
            </span>
          </div>
          <BugList bugs={bugs} />
        </section>
      </main>
    </div>
  );
}
export default App;
