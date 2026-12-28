
import React from "react";
import styles from "../ManagerDashboard.module.css";

function EmployeeLeaveHistory() {
  return (
    <div className={styles["history-container"]}>

      <div className={styles["history-header"]}>
        <h2>Employee Leave History</h2>
        <p>View previous leave records of employees</p>
      </div>

      <div className={styles["history-filters"]}>

        <input type="text" id="searchEmployee" name="searchEmployee" placeholder="Search Employee..."/>

       

        <div className={styles["date-filter"]}>
          <label>From:</label>
          <input type="date"/>
        </div>

        <div className={styles["date-filter"]}>
          <label>To:</label>
          <input type="date" />
        </div>

        <button className={styles["reset-filter"]}>
          Reset
        </button>

      </div>

      <div className={styles["history-table-wrapper"]}>
        <table className={styles["history-table"]}>
          <thead>
            <tr>
              <th>Employee</th>
              <th>Leave Type</th>
              <th>From Date</th>
              <th>To Date</th>
              <th>Days</th>
              <th>Apply Date</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
          </tbody>
        </table>
      </div>

    </div>
  );
}

export default EmployeeLeaveHistory;
