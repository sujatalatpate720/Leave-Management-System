const API_BASE_URL = import.meta.env.VITE_API_URL;

// Submit leave application

export const submitLeaveApplication = async (formData, accessToken) => {
    try{
          const responce = await fetch(`${API_BASE_URL}/api/leaves/apply`,{
            method: "POST",
            headers: {
                Authorization: `Bearer ${accessToken}`
            },
            body: formData
          });

        const data = await responce.json(); 
        
        if(!responce.ok)
        {
            throw new Error(
                data.message || "Unable to submit leave application."
            );
        }
        return data;
    }
    catch(error)
    {
       console.error("Leave API Error:", error);
    throw error;
    }
}

// Get leave requests for logged in employee

export const getMyLeaveRequests = async (accessToken) =>{
    try{
        const responce = await fetch(`${API_BASE_URL}/api/leaves`,{
            method: "GET",
            headers: {
                Authorization: `Bearer ${accessToken}`
            }
        });

        const data = await responce.json();

        if(!responce.ok)
        {
            throw new Error(
            data.message || "Unable to retrieve leave requests."
        );
        }
        return data;
    }
    catch (error) {
    console.error("Get Leave Requests API Error:", error);
    throw error;
  }
}