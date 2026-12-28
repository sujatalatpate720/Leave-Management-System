
import React ,{useEffect ,useState} from "react";
import styles from "../ManagerDashboard.module.css";

function PendingRequests() {

  const [requests, setRequests] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");


useEffect(() => {

     const fetchRequests = async () => {
        try {

         const response = await fetch("http://localhost:8000/api/leave-requests/Pending");

      if (!response.ok) { throw new Error("Failed to fetch requests");}

      const data = await response.json();
      setRequests(data);
         } catch (error) {
              setError(error.message);
             } finally {

      setLoading(false);
    }
  };

  fetchRequests();

}, []);

const handleApprove = async (id) => {

  const response = await fetch(
    `http://localhost:8000/api/leave-requests/approve/${id}`,
    {
      method: "PATCH"
    }
  );

  const data = await response.json();

  setRequests((prev) =>
    prev.filter((request) => request.requestId !== id)
  );

};

//Reject
const handleReject = async (id) => {
  const response = await fetch(
    `http://localhost:8000/api/leave-requests/reject/${id}`,
    {
      method: "PATCH"
    }
  );

  const data = await response.json();

 
    setRequests((prev) =>
      prev.filter((request) => request.requestId !== id)
  );

 
};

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
              <th>Reason</th>
              <th>Status</th>
              <th>Overlap</th>
              <th>Balance Check</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>

        {loading ? (

    <tr>
      <td colSpan="10">Loading requests...</td>
    </tr>

  ) : error ? (

    <tr>
      <td colSpan="10">{error}</td>
    </tr>

  ) : requests.length === 0 ? (

    <tr>
      <td colSpan="10">No pending requests found.</td>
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
        <td>{request.overlapDetected ? "Yes" : "No"}</td>
        <td>Not Checked</td>
     <td>
  <button
    onClick={() => handleApprove(request.requestId)}
    className={styles["approve-btn"]}
  >
    Approve
  </button>

  <button
   onClick={() => handleReject(request.requestId)}
    className={styles["reject-btn"]}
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
