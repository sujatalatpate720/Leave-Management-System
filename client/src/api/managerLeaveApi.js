
const API_BASE_URL = import.meta.env.VITE_API_URL;

// Fetch pending leave requests
export const getPendingLeaveRequests = async (accessToken) => {
  const response = await fetch(`${API_BASE_URL}/api/leaves/pending`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${accessToken}`
    }
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Unable to fetch pending requests.");
  }

  return data;
};

// Approve a leave request
export const approveLeaveRequest = async (requestId, accessToken) => {
  const response = await fetch(
    `${API_BASE_URL}/api/leaves/${encodeURIComponent(requestId)}/approve`,
    {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${accessToken}`
      }
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Unable to approve leave request.");
  }

  return data;
};

// Reject a leave request
export const rejectLeaveRequest = async (requestId, accessToken) => {
  const response = await fetch(
    `${API_BASE_URL}/api/leaves/${encodeURIComponent(requestId)}/reject`,
    {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${accessToken}`
      }
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Unable to reject leave request.");
  }

  return data;
};
