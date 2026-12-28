const API_BASE_URL = import.meta.env.VITE_API_URL;

// Get logged-in employee's leave balance
export const getMyLeaveBalance = async (accessToken) => {
    try{
        const response = await fetch(`${API_BASE_URL}/api/leave-balances/my`,
            {
                method: "GET",
                headers: {
                    Authorization: `Bearer ${accessToken}`
                }
            }
        );

        const data = await response.json();

        if(!response.ok)
        {
           throw new Error(
            data.message || "Unable to retrieve leave balance."
           );
        }
        return data;
    }
    catch(error)
    {
        console.error("Leave balance API error:", error);
        throw error;
    }
}