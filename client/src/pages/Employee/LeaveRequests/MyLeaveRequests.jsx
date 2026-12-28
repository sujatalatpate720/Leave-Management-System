import { useState, useEffect } from "react";
import { useMsal } from "@azure/msal-react";
import { ArrowLeft, Plus } from "lucide-react";

import { apiRequest } from "../../../config/authConfig";
import { getMyLeaveRequests } from "../../../api/leaveApi";
import style from "../LeaveRequests/MyLeaveRequests.module.css";

function LeaveRequests({ onBack, onApplyLeave })
{
    const {instance} = useMsal();

    const [leaveRequests, setLeaveRequests] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [leaveTypeFilter, setLeaveTypeFilter] = useState("");
    const [statusFilter, setStatusFilter] = useState("");
    const [yearFilter, setYearFilter] = useState("");

    const [currentPage, setCurrentPage] = useState(1);
    const recordsPerPage = 10;

    // Format date as DD-Mon-YYYY
  const formatDate = (dateValue) => {
    if (!dateValue) return "-";

    const date = new Date(dateValue);

    if (Number.isNaN(date.getTime())) return "-";

    const day = String(date.getDate()).padStart(2, "0");
    const month = date.toLocaleString("en-IN", {
      month: "short"
    });
    const year = date.getFullYear();

    return `${day}-${month}-${year}`;
  };

  // Fetch employee leave requests
  useEffect(()=>{
    const fetchLeaveRequests = async () => {
        try
        {
            setLoading(true);
            setError("");

            const account = instance.getActiveAccount() || instance.getAllAccounts()[0];

            if (!account) {
            throw new Error("Please sign in again.");
            }

            const tokenResponse = await instance.acquireTokenSilent({
                ...apiRequest,
                account
            });
            const responce = await getMyLeaveRequests(
                tokenResponse.accessToken
            );

            setLeaveRequests(responce.leaveRequests || []);
        }
        catch (err) {
        console.error("Error fetching leave requests:", err);
        setError(
          err.message || "Unable to load leave requests."
        );
      } finally {
        setLoading(false);
      }
    };
    fetchLeaveRequests();
  },[instance]);

    // Apply filters
  const filteredRequests = leaveRequests.filter((request) => {
    const matchesLeaveType =
      !leaveTypeFilter ||
      request.leaveType === leaveTypeFilter;

    const matchesStatus =
      !statusFilter ||
      request.status === statusFilter;

    const requestYear = request.submittedAt
      ? new Date(request.submittedAt).getFullYear().toString()
      : "";

    const matchesYear =
      !yearFilter || requestYear === yearFilter;

    return (
      matchesLeaveType &&
      matchesStatus &&
      matchesYear
    );
  });

  // Pagination
  const totalPages = Math.ceil(
    filteredRequests.length / recordsPerPage
  );

  const startIndex = (currentPage - 1) * recordsPerPage;

  const currentRecords = filteredRequests.slice(
    startIndex,
    startIndex + recordsPerPage
  );

  // Available years from submitted requests
  const years = [
    ...new Set(
      leaveRequests
        .filter((request) => request.submittedAt)
        .map((request) =>
          new Date(request.submittedAt).getFullYear().toString()
        )
    )
  ].sort((a, b) => b - a);

  const handleFilterChange = (setter, value) => {
    setter(value);
    setCurrentPage(1);
  };

  return (
    <div className={style.leaveRequestContainer}>
      <div className={style.pageHeader}>
        <div>
          <h2>Leave Request</h2>
          <p>
            Track submitted requests and review their current status.
          </p>
        </div>

        <div className={style.headerActions}>
          <button
            type="button"
            className={style.backButton}
            onClick={onBack}
          >
            <ArrowLeft size={18} />
            Back
          </button>

          <button
            type="button"
            className={style.applyButton}
            onClick={onApplyLeave}
          >
            <Plus size={17} />
            Apply Leave
          </button>
        </div>
      </div>

      <div className={style.filterSection}>
        <h3>Leave Requests</h3>

        <div className={style.filters}>
          <select
            value={leaveTypeFilter}
            onChange={(e) =>
              handleFilterChange(
                setLeaveTypeFilter,
                e.target.value
              )
            }
          >
            <option value="">All Leave Types</option>
            <option value="Casual">Casual</option>
            <option value="Sick">Sick</option>
            <option value="Privilege">Privilege</option>
            <option value="Maternity">Maternity</option>
            <option value="Compensatory">Compensatory</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) =>
              handleFilterChange(
                setStatusFilter,
                e.target.value
              )
            }
          >
            <option value="">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="Approved">Approved</option>
            <option value="Rejected">Rejected</option>
            <option value="Cancelled">Cancelled</option>
          </select>

          <select
            value={yearFilter}
            onChange={(e) =>
              handleFilterChange(
                setYearFilter,
                e.target.value
              )
            }
          >
            <option value="">Select Year</option>
            {years.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </div>
      </div>

      {loading ? (
        <p className={style.message}>Loading leave requests...</p>
      ) : error ? (
        <p className={style.errorMessage}>{error}</p>
      ) : (
        <>
          <div className={style.tableWrapper}>
            <table className={style.leaveTable}>
              <thead>
                <tr>
                  <th>Apply Date</th>
                  <th>Leave Type</th>
                  <th>Start Date</th>
                  <th>End Date</th>
                  <th>Days</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {currentRecords.length > 0 ? (
                  currentRecords.map((request) => (
                    <tr key={request._id}>
                      <td>{formatDate(request.submittedAt)}</td>
                      <td>{request.leaveType}</td>
                      <td>{formatDate(request.startDate)}</td>
                      <td>{formatDate(request.endDate)}</td>
                      <td>{request.duration}</td>
                      <td>
                        <span
                          className={`${style.status} ${
                            style[request.status?.toLowerCase()]
                          }`}
                        >
                          {request.status}
                        </span>
                      </td>
                      <td>
                        {request.status === "Pending" ? (
                          <span className={style.actionPending}>
                            Awaiting approval
                          </span>
                        ) : (
                          <span className={style.noAction}>-</span>
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" className={style.noRecords}>
                      No leave requests found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className={style.pagination}>
            <span>
              Showing{" "}
              {filteredRequests.length === 0
                ? 0
                : startIndex + 1}
              {" - "}
              {Math.min(
                startIndex + recordsPerPage,
                filteredRequests.length
              )}{" "}
              of {filteredRequests.length} records
            </span>

            <div className={style.pageButtons}>
              <button
                type="button"
                disabled={currentPage === 1}
                onClick={() =>
                  setCurrentPage((page) => page - 1)
                }
              >
                Previous
              </button>

              <span>
                {totalPages === 0 ? 0 : currentPage} / {totalPages}
              </span>

              <button
                type="button"
                disabled={
                  currentPage === totalPages || totalPages === 0
                }
                onClick={() =>
                  setCurrentPage((page) => page + 1)
                }
              >
                Next
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default LeaveRequests;