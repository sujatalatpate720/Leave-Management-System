
import React from "react";
import styles from "../ManagerDashboard.module.css";


function PendingRequests() {
  return (
    <div className={styles["pending-requests"]}>
      <h2>Pending Requests</h2>

      <p className={styles["pending-subtitle"]}>
        Review and manage employee leave requests.
      </p>

      <div className={styles["pending-table-container"]}>
        <table className={styles["pending-table"]}>
          <thead>
            <tr>
              <th>Request ID</th>
              <th>Employee</th>
              <th>Leave Type</th>
              <th>Start Date</th>
              <th>End Date</th>
              <th>Days</th>
              <th>Overlap</th>
              <th>Balance
                Check
              </th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default PendingRequests;
