import { useState } from "react";
import { useMsal } from "@azure/msal-react";
import { apiRequest } from "../../../config/authConfig";
import { submitLeaveApplication } from "../../../api/leaveApi";
import { ArrowLeft, PhoneCallIcon, UserRound } from "lucide-react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css"
import style from "../ApplyLeave/ApplyLeave.module.css";

function ApplyLeave({onBack})
{
  const { instance } = useMsal();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [leaveType, setLeaveType] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [dayType, setDayType] = useState("Full Day");
  const [reason, setReason] = useState("");
  const [supportingDocument, setSupportingDocument] = useState(null);

  const holidays = [];
  const isSingleDay = startDate && endDate && startDate === endDate;

  const formatDate = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const convertToDate = (dateString) => {
  if (!dateString) return null;

  const [year, month, day] = dateString.split("-");
  return new Date(Number(year), Number(month) - 1, Number(day));
};

  const today = new Date();
  const minimumStartDate = new Date(today);

  if(leaveType === "Maternity")
  {
    minimumStartDate.setDate(minimumStartDate.getDate()+56);
  }

  const minStartDate = formatDate(minimumStartDate);

  const calculateDuration = () => {
  if (!startDate || !endDate || endDate < startDate) return 0;

  let count = 0;

  const currentDate = new Date(`${startDate}T00:00:00`);
  const lastDate = new Date(`${endDate}T00:00:00`);

  while (currentDate <= lastDate) {
    const day = currentDate.getDay();
    const formattedDate = formatDate(currentDate);

    if (leaveType === "Maternity") {
      // Count all calendar days for Maternity Leave
      count++;
    } else {
      // Exclude weekends and holidays for other leave types
      if (day !== 0 && day !== 6 && !holidays.includes(formattedDate)) {
        count++;
      }
    }

    currentDate.setDate(currentDate.getDate() + 1);
  }

  return count;
};

  const duration = calculateDuration();

  const isDocumentRequired =
  leaveType === "Sick" && duration > 2;

  const handleCancel = () => {
  setLeaveType("");
  setStartDate("");
  setEndDate("");
  setReason("");
  setSupportingDocument(null);
};

const handleSubmit = async (e) => {
  e.preventDefault();

  if (isDocumentRequired && !supportingDocument) {
    alert(
      "Please upload a supporting document for Sick Leave exceeding 2 days."
    );
    return;
  }

  try {
    setIsSubmitting(true);

    // Get the currently authenticated employee account.
    const account =
      instance.getActiveAccount() || instance.getAllAccounts()[0];

    if (!account) {
      throw new Error("Please sign in again to continue.");
    }

    // Get Microsoft Entra API access token.
    const tokenResponse = await instance.acquireTokenSilent({
      ...apiRequest,
      account
    });

    const accessToken = tokenResponse.accessToken;

    // Prepare form data.
    const formData = new FormData();

    formData.append("leaveType", leaveType);
    formData.append("startDate", startDate);
    formData.append("endDate", endDate);
    formData.append("dayType", dayType);
    formData.append("reason", reason);

    if (supportingDocument) {
      formData.append("supportingDocument", supportingDocument);
    }

    // Call backend API.
    const response = await submitLeaveApplication(
      formData,
      accessToken
    );

    alert(response.message);

  } catch (error) {
    console.error("Leave submission failed:", error);
    alert(error.message || "Unable to submit leave application.");

  } finally {
    setIsSubmitting(false);
  }
};

    return(
        <div className={style.applyLeaveContainer}>
          {/*  Page Heading */}
            <div className={style.pageHeader}>
  <h2>Apply for Leave</h2>

  <button className={style.backButton} onClick={onBack}>
    <ArrowLeft size={16} />
    <span>Back</span>
  </button>
</div>

            {/* Main content */}
            <div className={style.applyLeaveLayout}>

              {/* Left side - leave form */}
              <div className={style.leaveFormSection}>
              <h3>Leave Request Details</h3>
              <small>Complete the required fields. The system will check the applicable rules.​</small>
              
<form onSubmit={handleSubmit}>
  {/* First row: Leave Type, Start Date, End Date */}
  <div className={style.formTopRow}>

    <div className={style.formGroup}>
      <label htmlFor="leaveType">Leave Type *</label>
      <select
        id="leaveType"
        name="leaveType"
        value={leaveType}
        onChange={(e) => {
          setLeaveType(e.target.value);
          setStartDate("");
          setEndDate("");
        }}
        required
      >
        <option value="">Select Leave Type</option>
        <option value="Casual">Casual Leave</option>
        <option value="Sick">Sick Leave</option>
        <option value="Privilege">Privilege Leave</option>
        <option value="Maternity">Maternity Leave</option>
        <option value="Compensatory">Compensatory Leave</option>
      </select>
    </div>

    <div className={style.formGroup}>
  <label htmlFor="startDate">Start Date *</label>

  <DatePicker
    id="startDate"
    selected={convertToDate(startDate)}
    onChange={(date) => {
    setStartDate(date ? formatDate(date) : "");
    setDayType("Full Day");
  }}
    minDate={convertToDate(minStartDate)}
    dateFormat="dd-MMM-yyyy"
    placeholderText="DD-MON-YYYY"
    className={style.dateInput}
    required
  />
</div>

    <div className={style.formGroup}>
  <label htmlFor="endDate">End Date *</label>

  <DatePicker
    id="endDate"
    selected={convertToDate(endDate)}
    onChange={(date) => {
  setEndDate(date ? formatDate(date) : "");
  setDayType("Full Day");
}}
    minDate={convertToDate(startDate || minStartDate)}
    dateFormat="dd-MMM-yyyy"
    placeholderText="DD-MON-YYYY"
    className={style.dateInput}
    required
  />
</div>

  </div>

  {/* Second row: Duration and Reason */}
  <div className={style.formMiddleRow}>

    <div className={style.formGroup}>

  {isSingleDay ? (
    <>
      <label>Leave Duration *</label>

      <div className={style.halfDayOptions}>

        <label>
          <input
            type="radio"
            name="dayType"
            value="Full Day"
            checked={dayType === "Full Day"}
            onChange={(e) => setDayType(e.target.value)}
          />
          Full Day
        </label>

        <label>
          <input
            type="radio"
            name="dayType"
            value="First Half"
            checked={dayType === "First Half"}
            onChange={(e) => setDayType(e.target.value)}
          />
          First Half
        </label>

        <label>
          <input
            type="radio"
            name="dayType"
            value="Second Half"
            checked={dayType === "Second Half"}
            onChange={(e) => setDayType(e.target.value)}
          />
          Second Half
        </label>

      </div>
    </>
  ) : (
    <>
      <label htmlFor="duration">Duration</label>

      <input
        type="text"
        id="duration"
        value={`${duration} Day(s)`}
        readOnly
      />
    </>
  )}

</div>

    <div className={style.formGroup}>
      <label htmlFor="reason">Reason for Leave *</label>
      <textarea
        id="reason"
        name="reason"
        value={reason}
        onChange={(e) => setReason(e.target.value)}
        placeholder="Please provide a reason for your leave..."
        rows="3"
        maxLength={500}
        required
      />
      <small>{reason.length}/500 characters</small>
    </div>

  </div>

  {/* Third row: Supporting Document */}
  <div className={style.formGroup}>
  <label htmlFor="supportingDocument">
    Supporting Document
  </label>

  <input
    id="supportingDocument"
    type="file"
    accept=".pdf,.jpg,.jpeg,.png"
    onChange={(e) =>
      setSupportingDocument(e.target.files[0] || null)
    }
    required={isDocumentRequired}
  />

  <small>
    {isDocumentRequired
      ? "Required for Sick Leave exceeding 2 working days."
      : "Optional for this leave request."}
  </small>
</div>

  {/* Last row: Buttons */}
  <div className={style.formButtons}>
    <button
      type="button"
      className={style.cancelButton}
      onClick={handleCancel}
    >
      Cancel
    </button>

    <button
  type="submit"
  className={style.submitButton}
  disabled={isSubmitting}
>
  {isSubmitting ? "Submitting..." : "Submit Request"}
</button>
  </div>

</form>

              </div>

            {/* Right side - Information */}
            <div className={style.leaveInfoSection}>

  {/* Before You Submit */}
  <div className={style.beforeSubmit}>
    <h3>Before You Submit</h3>

    <ul>
      <li>Select the appropriate leave type.</li>
      <li>Choose valid start and end dates.</li>
      <li>Provide a detailed reason for your leave.</li>
      <li>Check your available leave balance.</li>
         <li>Review your application before submitting.</li>
    </ul>

  </div>

  {/* Emergency Contact */}
  <div className={style.emergencyContact}>
    <h3 className={style.emergencyHeading}>
  <PhoneCallIcon size={16} />
  Emergency Leave Contact
</h3>

    <p>If you need to take emergency leave, please contact your assigned reporting manager.</p>

    <div className={style.assignedApprover}>
  <h3>Your Assigned Approver</h3>

  <div className={style.approverDetails}>
    <UserRound size={25} />
    <h3>Shishir Bagchi​</h3>
  </div>
  
</div>

  </div>

</div>
              </div>
        
        </div>
       
    );
}

export default ApplyLeave;
