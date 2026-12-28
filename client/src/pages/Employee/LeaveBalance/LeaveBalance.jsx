import { useEffect, useState } from "react";
import { useMsal } from "@azure/msal-react";
import { ArrowLeft } from "lucide-react";

import {apiRequest} from "../../../config/authConfig";
import { getMyLeaveBalance } from "../../../api/leaveBalanceApi";
import style from "../LeaveBalance/LeaveBalance.module.css";

function LeaveBalance({ onBack }) {
  const { instance } = useMsal();

  const [leaveBalances, setLeaveBalances] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch employee leave balance
  useEffect(() => {
    let isMounted = true;

    const fetchLeaveBalance = async () => {
      try {
        setLoading(true);
        setError("");

        const account =
          instance.getActiveAccount() ||
          instance.getAllAccounts()[0];

        if (!account) {
          throw new Error("Please sign in again.");
        }

        // Get Microsoft access token
        const tokenResponse = await instance.acquireTokenSilent({
          ...apiRequest,
          account
        });

        // Call backend API
        const response = await getMyLeaveBalance(
          tokenResponse.accessToken
        );

        if (isMounted) {
          setLeaveBalances(response.leaveBalances || []);
        }

      } catch (err) {
        console.error("Leave Balance Error:", err);

        if (isMounted) {
          setError(
            err.message || "Unable to load leave balance."
          );
        }

      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchLeaveBalance();

    return () => {
      isMounted = false;
    };

  }, [instance]);

  // Leave types displayed in summary cards
  const summaryLeaveTypes = [
    "Casual",
    "Sick",
    "Privilege"
  ];

  return (
    <div className={style.leaveBalanceContainer}>

      {/* Page Header */}
      <div className={style.pageHeader}>
        <div>
          <h2>My Leave Balance</h2>
          <p>
            A transparent breakdown of leave entitlement,
            usage, and remaining balance.
          </p>
        </div>

        <button
          type="button"
          className={style.backButton}
          onClick={onBack}
        >
          <ArrowLeft size={18} />
          Back
        </button>
      </div>

      {loading ? (
        <p className={style.message}>
          Loading leave balance...
        </p>
      ) : error ? (
        <p className={style.errorMessage}>
          {error}
        </p>
      ) : (
        <>
          {/* Leave Balance Summary */}
          <div className={style.summarySection}>

            <h3>Employee Leave Balance</h3>

            <div className={style.summaryCards}>
              {summaryLeaveTypes.map((leaveType) => {

                const balance = leaveBalances.find(
                  (item) => item.leaveType === leaveType
                );

                return (
                  <div
                    key={leaveType}
                    className={`${style.balanceCard} ${
                      style[leaveType.toLowerCase()]
                    }`}
                  >
                    <div className={style.balanceNumber}>
                      {balance?.available ?? 0}
                    </div>

                    <span>
                      {leaveType} Leave
                    </span>
                  </div>
                );
              })}
            </div>

          </div>

          {/* Leave Balance Table */}
          <div className={style.tableWrapper}>

            <table className={style.balanceTable}>

              <thead>
                <tr>
                  <th>Leave Type</th>
                  <th>Leave Balance</th>
                  <th>Availed</th>
                  <th>Pending</th>
                  <th>Available</th>
                </tr>
              </thead>

              <tbody>
                {leaveBalances.length > 0 ? (
                  leaveBalances.map((balance) => (
                    <tr key={balance.leaveType}>
                      <td>
                        {balance.leaveType} Leave
                      </td>

                      <td>
                        {balance.entitlement}
                      </td>

                      <td>
                        {balance.availed}
                      </td>

                      <td>
                        {balance.pending}
                      </td>

                      <td>
                        {balance.available}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className={style.noRecords}>
                      No leave balance available.
                    </td>
                  </tr>
                )}
              </tbody>

            </table>

          </div>
        </>
      )}

    </div>
  );
}

export default LeaveBalance;