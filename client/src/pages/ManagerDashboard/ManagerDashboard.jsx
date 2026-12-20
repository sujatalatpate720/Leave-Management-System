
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
  const [profileOpen, setProfileOpen] = useState(false);
  const [activePage, setActivePage] = useState("dashboard");
  const [menuOpen, setMenuOpen] = useState(false);

  // Page change and close mobile menu
  const handlePageChange = (page) => {
    setActivePage(page);
    setMenuOpen(false);
  };

  return (
    <div className={styles["dashboard-container"]}>

      {/* Sidebar */}
      <aside
        className={`${styles.sidebar} ${
          menuOpen ? styles["sidebar-open"] : ""
        }`}
      >

        <nav className={styles["sidebar-nav"]}>

          <button
            className={styles["sidebar-button"]}
            onClick={() => handlePageChange("pending")}
          >
            Pending Requests
          </button>

          <button
            className={styles["sidebar-button"]}
            onClick={() => handlePageChange("search")}
          >
            Search Employee
          </button>

          <button
            className={styles["sidebar-button"]}
            onClick={() => handlePageChange("history")}
          >
            Employee Leave History
          </button>

          <button
            className={styles["sidebar-button"]}
            onClick={() => handlePageChange("approve")}
          >
            Approve Leave Request
          </button>

          <button
            className={styles["sidebar-button"]}
            onClick={() => handlePageChange("balance")}
          >
            Team Leave Balance
          </button>

          <button
            className={styles["sidebar-button"]}
            onClick={() => handlePageChange("reject")}
          >
            Reject Leave Request
          </button>

        </nav>

        {/* Logout */}
        <div className={styles["sidebar-logout"]}>
          <button>
            ↪ Logout
          </button>
        </div>

      </aside>

      {/* Mobile Menu Overlay */}
      {menuOpen && (
        <div
          className={styles["menu-overlay"]}
          onClick={() => setMenuOpen(false)}
        />
      )}

      {/* Main Content */}
      <div className={styles["main-content"]}>

        {/* Navbar */}
        <header className={styles.navbar}>

          <div className={styles["navbar-left"]}>

            {/* Hamburger Button */}
            <button
              className={styles["hamburger-button"]}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
            >
              ☰
            </button>

            <img src={logo} alt="Logo" />
            <span>Leave Management</span>

          </div>

          {/* Profile */}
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

                <p>
                  <strong>Name:</strong> Manager Name
                </p>

                <p>
                  <strong>ID:</strong> Manager ID
                </p>
              </div>
            )}

          </div>

        </header>

        {/* Page Content */}
        <div className={styles["page-content"]}>

          {activePage === "dashboard" && (
                 <div className={styles["home-dashboard"]}>

                    <h2>Manager / Approver View</h2>

                    <div className={styles["summary-cards"]}>

                     <div className={styles["summary-card"]}>
                         <h3>8</h3>
                             <p>Pending Requests</p>
                                 </div>

                                <div className={styles["summary-card"]}>
                                      <h3>14</h3>
                                       <p>Approved This Month</p>
                                        </div>

                                           </div>

                             {/* Pending Requests */}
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
