
import React, { useState } from "react";
import styles from "./ManagerDashboard.module.css";
import logo from "../../assets/pic.png";

import PendingRequests from "./components/PendingRequests";
import SearchEmployee from "./components/SearchEmployee";
import EmployeeLeaveHistory from "./components/EmployeeLeaveHistory";
import ApproveLeaveRequest from "./components/ApproveLeaveRequest";
import TeamLeaveBalance from "./components/TeamLeaveBalance";
import RejectLeaveRequest from "./components/RejectLeaveRequest";

function ManagerDashboard() {
  const [activePage, setActivePage] = useState("dashboard");
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const changePage = (page) => {
    setActivePage(page);
    setMenuOpen(false);
  };

  return (
    <div className={styles["dashboard-container"]}>

      {/* Sidebar */}
      <aside className={`${styles.sidebar} ${menuOpen ? styles["sidebar-open"] : ""}`}>
        <nav className={styles["sidebar-nav"]}>

          <button className={styles["sidebar-button"]} onClick={() => changePage("pending")}>
            Pending Requests
          </button>

          <button className={styles["sidebar-button"]} onClick={() => changePage("search")}>
            Search Employee
          </button>

          <button className={styles["sidebar-button"]} onClick={() => changePage("history")}>
            Employee Leave History
          </button>

          <button className={styles["sidebar-button"]} onClick={() => changePage("approve")}>
            Approve Leave Request
          </button>

          <button className={styles["sidebar-button"]} onClick={() => changePage("balance")}>
            Team Leave Balance
          </button>

          <button className={styles["sidebar-button"]} onClick={() => changePage("reject")}>
            Reject Leave Request
          </button>

        </nav>

        <div className={styles["sidebar-logout"]}>
          <button>↪ Logout</button>
        </div>
      </aside>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          className={styles["menu-overlay"]}
          onClick={() => setMenuOpen(false)}
        />
      )}

      {/* Main Content */}
      <div className={styles["main-content"]}>

        <header className={styles.navbar}>
          <div className={styles["navbar-left"]}>

            <button
              className={styles["menu-button"]}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              ☰
            </button>

            <img src={logo} alt="Logo" />
            <span>Leave Management</span>
          </div>

          <div className={styles["navbar-right"]}>
            <button
              className={styles["profile-button"]}
              onClick={() => setProfileOpen(!profileOpen)}
            >
              👤
            </button>

            {profileOpen && (
              <div className={styles["profile-dropdown"]}>
                <h3>Manager Profile</h3>
                <p><strong>Name:</strong> Manager Name</p>
                <p><strong>ID:</strong> Manager ID</p>
              </div>
            )}
          </div>
        </header>

        <div className={styles["page-content"]}>

          {activePage === "dashboard" && (
            <div className={styles["home-dashboard"]}>
              <h2>Manager Approver </h2>

              <div className={styles["summary-cards"]}>
                <div className={styles["summary-card"]}>
                  <h3></h3>
                  <p>Pending Requests</p>
                </div>

                <div className={styles["summary-card"]}>
                  <h3></h3>
                  <p>Approved This Month</p>
                </div>
              </div>

              <div className={styles["pending-section"]}>
                <PendingRequests />
              </div>
            </div>
          )}

          {activePage === "pending" && <PendingRequests />}
          {activePage === "search" && <SearchEmployee />}
          {activePage === "history" && <EmployeeLeaveHistory />}
          {activePage === "approve" && <ApproveLeaveRequest />}
          {activePage === "balance" && <TeamLeaveBalance />}
          {activePage === "reject" && <RejectLeaveRequest />}

        </div>
      </div>
    </div>
  );
}

export default ManagerDashboard;
