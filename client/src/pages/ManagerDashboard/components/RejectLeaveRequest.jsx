
import React from "react";
import styles from "../ManagerDashboard.module.css";

function RejectLeaveRequest() {
  return (
    <div className={styles["action-container"]}>
      <div className={styles["action-header"]}>
        <h2>Reject Leave Request</h2>
        <p>Review and reject employee leave requests</p>
      </div>

      <div className={styles["action-table-wrapper"]}>
        <table className={styles["action-table"]}>
          <thead>
            <tr>
              <th>Request ID</th>
              <th>Employee</th>
              <th>Leave Type</th>
              <th>From Date</th>
              <th>To Date</th>
              <th>Days</th>
              <th>Reason</th>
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

export default RejectLeaveRequest;
