
import React, { useEffect, useState } from "react";
import { useMsal } from "@azure/msal-react";
import { InteractionRequiredAuthError } from "@azure/msal-browser";
import { apiRequest } from "../../../config/authConfig";

import {
  getPendingLeaveRequests,
  approveLeaveRequest,
  rejectLeaveRequest
} from "../../../api/managerLeaveApi";

import styles from "../ManagerDashboard.module.css";

function PendingRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionLoading, setActionLoading] = useState("");
  const [message, setMessage] = useState("");

  const { instance, accounts } = useMsal();

  const getAccessToken = async () => {
    const account = instance.getActiveAccount() || accounts[0];

    if (!account) {
      throw new Error("Please sign in again.");
    }

    try {
      const tokenResponse = await instance.acquireTokenSilent({
        ...apiRequest,
        account
      });

      return tokenResponse.accessToken;
    } catch (error) {
      if (error instanceof InteractionRequiredAuthError) {
        await instance.acquireTokenRedirect({
          ...apiRequest,
          account
        });
      }

      throw error;
    }
  };

  const fetchRequests = async () => {
    try {
      setError("");
      const accessToken = await getAccessToken();
      const data = await getPendingLeaveRequests(accessToken);

      setRequests(data);
    } catch (error) {
      setError(error.message || "Failed to fetch pending requests.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const handleAction = async (requestId, action) => {
    try {
      setActionLoading(requestId);
      setError("");
      setMessage("");

      const accessToken = await getAccessToken();

      if (action === "approve") {
        await approveLeaveRequest(requestId, accessToken);
        setMessage("Leave request approved successfully.");
      } else {
        await rejectLeaveRequest(requestId, accessToken);
        setMessage("Leave request rejected successfully.");
      }

      setRequests((previous) =>
        previous.filter((request) => request.requestId !== requestId)
      );
    } catch (error) {
      setError(error.message || "Unable to update leave request.");
    } finally {
      setActionLoading("");
    }
  };

  return (
    <div className={styles["pending-requests"]}>
      <h2>Pending Requests</h2>

      <p className={styles["pending-subtitle"]}>
        Review and manage employee leave requests.
      </p>

      {message && <p>{message}</p>}
      {error && <p role="alert">{error}</p>}

      <div className={styles["pending-table-container"]}>
        <table className={styles["pending-table"]}>
          <thead>
            <tr>
              <th>Request ID</th>
              <th>Employee Email</th>
              <th>Leave Type</th>
              <th>Start Date</th>
              <th>End Date</th>
              <th>Days</th>
              <th>Day Type</th>
              <th>Reason</th>
              <th>Status</th>
              <th>Balance Check</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="11">Loading requests...</td>
              </tr>
            ) : error && requests.length === 0 ? (
              <tr>
                <td colSpan="11">{error}</td>
              </tr>
            ) : requests.length === 0 ? (
              <tr>
                <td colSpan="11">No pending requests found.</td>
              </tr>
            ) : (
              requests.map((request) => (
                <tr key={request._id}>
                  <td>{request.requestId}</td>
                  <td>{request.employeeEmail}</td>
                  <td>{request.leaveType}</td>
                  <td>
                    {new Date(request.startDate).toLocaleDateString("en-GB")}
                  </td>
                  <td>
                    {new Date(request.endDate).toLocaleDateString("en-GB")}
                  </td>
                  <td>{request.duration}</td>
                  <td>{request.dayType}</td>
                  <td>{request.reason}</td>
                  <td>{request.status}</td>
                  <td>Not Checked</td>
                  <td>
                    <button
                      onClick={() =>
                        handleAction(request.requestId, "approve")
                      }
                      className={styles["approve-btn"]}
                      disabled={actionLoading === request.requestId}
                    >
                      {actionLoading === request.requestId
                        ? "Processing..."
                        : "Approve"}
                    </button>

                    <button
                      onClick={() =>
                        handleAction(request.requestId, "reject")
                      }
                      className={styles["reject-btn"]}
                      disabled={actionLoading === request.requestId}
                    >
                      Reject
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default PendingRequests;
