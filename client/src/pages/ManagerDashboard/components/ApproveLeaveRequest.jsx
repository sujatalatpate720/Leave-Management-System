
import React from "react";
import styles from "../ManagerDashboard.module.css";

function ApproveLeaveRequest() {
  return (
    <div className={styles["action-container"]}>
      <div className={styles["action-header"]}>
        <h2>Approve Leave Request</h2>
        <p>Review and approve employee leave requests</p>
      </div>

      <div className={styles["action-table-wrapper"]}>
        <table className={styles["action-table"]}>
          <thead>
            <tr>
              <th>Employee</th>
              <th>Leave Type</th>
              <th>From Date</th>
              <th>To Date</th>
              <th>Days</th>
              <th>Apply Date</th>
              <th>Status</th>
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

export default ApproveLeaveRequest;
