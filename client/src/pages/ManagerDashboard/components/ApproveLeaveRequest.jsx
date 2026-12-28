
import React, { useState, useEffect } from "react";
import styles from "../ManagerDashboard.module.css";

function ApproveLeaveRequest() {

  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {

    const fetchApprovedRequests = async () => {
      try {
        const response = await fetch(
          "http://localhost:8000/api/leave-requests/approve"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch approved requests");
        }

        const data = await response.json();
        setRequests(data);

      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchApprovedRequests();

  }, []);

  return (
    <div className={styles["action-container"]}>

      <div className={styles["action-header"]}>
        <h2>Approve Leave Request</h2>
        <p>Review approved employee leave requests</p>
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
              <th>Status</th>
            </tr>
          </thead>

          <tbody>

            {loading ? (
              <tr>
                <td colSpan="6">Loading...</td>
              </tr>

            ) : error ? (
              <tr>
                <td colSpan="6">{error}</td>
              </tr>

            ) : requests.length === 0 ? (
              <tr>
                <td colSpan="6">No approved requests found.</td>
              </tr>

            ) : (

              requests.map((request) => (
                <tr key={request._id}>
                  <td>{request.employeeName}</td>
                  <td>{request.leaveTypeName}</td>
                  <td>
                    {new Date(request.startDate).toLocaleDateString()}
                  </td>
                  <td>
                    {new Date(request.endDate).toLocaleDateString()}
                  </td>
                  <td>{request.totalDays}</td>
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

export default ApproveLeaveRequest;
