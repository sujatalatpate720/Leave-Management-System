
import React from "react";
import styles from "../ManagerDashboard.module.css";

function TeamLeaveBalance() {
  return (
    <div className={styles["team-balance-container"]}>

      <div className={styles["team-balance-header"]}>
        <h2>Team Leave Balance</h2>
        <p>View leave balance details of your team members.</p>
      </div>

      <div className={styles["team-balance-filters"]}>

        <input
          type="text"
          placeholder="Search Employee ID or Name..."
        />

       
      </div>

      <div className={styles["team-balance-table-wrapper"]}>
        <table className={styles["team-balance-table"]}>

          <thead>
            <tr>
              <th>Employee ID</th>
              <th>Employee Name</th>
              <th>Leave Type</th>
              <th>Total Entitlement</th>
              <th>Used Leaves</th>
              <th>Available Leaves</th>
            </tr>
          </thead>

          <tbody>
          </tbody>

        </table>
      </div>

    </div>
  );
}

export default TeamLeaveBalance;
