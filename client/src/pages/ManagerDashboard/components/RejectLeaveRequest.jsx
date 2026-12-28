
import React, { useState, useEffect } from "react";
import styles from "../ManagerDashboard.module.css";

function RejectLeaveRequest() {

const [requests, setRequests] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");

useEffect(() => {
  const fetchRejectedRequests = async () => {
    try {
      const response = await fetch(
        "http://localhost:8000/api/leave-requests/reject"
      );

      if (!response.ok) {
        throw new Error("Failed to fetch rejected requests");
      }

      const data = await response.json();
      setRequests(data);

    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  fetchRejectedRequests();
}, []);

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
  {loading ? (
    <tr>
      <td colSpan="8">Loading...</td>
    </tr>
  ) : error ? (
    <tr>
      <td colSpan="8">{error}</td>
    </tr>
  ) : requests.length === 0 ? (
    <tr>
      <td colSpan="8">No rejected requests found.</td>
    </tr>
  ) : (
    requests.map((request) => (
      <tr key={request._id}>
        <td>{request.requestId}</td>
        <td>{request.employeeName}</td>
        <td>{request.leaveTypeName}</td>
        <td>{new Date(request.startDate).toLocaleDateString("en-GB")}</td>
        <td>{new Date(request.endDate).toLocaleDateString("en-GB")}</td>
        <td>{request.totalDays}</td>
        <td>{request.reason}</td>
        <td>{request.status}</td>
      </tr>
    ))
  )}
</tbody>
        </table>
      </div>
    </div>
  );
}

export default RejectLeaveRequest;
