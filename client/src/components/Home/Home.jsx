import { useMsal } from "@azure/msal-react";
import { InteractionRequiredAuthError } from "@azure/msal-browser";
import { apiRequest } from "../../config/authConfig";
import { useAuth } from "../../context/authContext";
import { useState, useEffect } from "react";
import Header from "../Header/Header";
import Sidebar from "../Sidebar/Sidebar";
import ApplyLeave from "../../pages/Employee/ApplyLeave/ApplyLeave";
import LeaveRequests from "../../pages/Employee/LeaveRequests/MyLeaveRequests";
import LeaveBalance from "../../pages/Employee/LeaveBalance/LeaveBalance";
import PendingRequests from "../../pages/ManagerDashboard/components/PendingRequests";

import style from "../Home/Home.module.css";

function Home() {
  const { user } = useAuth();
  const { instance, accounts } = useMsal();

const roles = user?.roles || [];

const [selectedRole, setSelectedRole] = useState("Employee");
  const [selectedMenu, setSelectedMenu] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const [menus, setMenus] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
  let isMounted = true;

  const fetchMenus = async () => {
    try {
      setLoading(true);
      setError("");
      setMenus([]);

      const account =
        instance.getActiveAccount() || accounts[0];

      if (!account) {
        throw new Error("Microsoft account not found. Please log in again.");
      }

      // Get Microsoft access token
      const tokenResponse = await instance.acquireTokenSilent({
        ...apiRequest,
        account
      });

      // Call protected backend API
      const response = await fetch(
        `http://localhost:5000/api/menus?role=${encodeURIComponent(selectedRole)}`,
        {
          headers: {
            Authorization: `Bearer ${tokenResponse.accessToken}`
          }
        }
      );

      if (!response.ok) {
        throw new Error("Failed to fetch menus");
      }

      const data = await response.json();

      if (isMounted) {
        setMenus(data.menus || []);
      }

    } catch (error) {
      if (error instanceof InteractionRequiredAuthError) {
        const account =
          instance.getActiveAccount() || accounts[0];

        if (account) {
          await instance.acquireTokenRedirect({
            ...apiRequest,
            account
          });
        }
        return;
      }

      console.error("Menu API error:", error);

      if (isMounted) {
        setError(error.message || "Unable to load menus. Please try again.");
      }

    } finally {
      if (isMounted) {
        setLoading(false);
      }
    }
  };

  fetchMenus();

  return () => {
    isMounted = false;
  };

}, [selectedRole, instance, accounts]);

  const handleMenuSelect = (menu) => {
    setSelectedMenu(menu);
  };

  const handleApplyLeave = () => {
  const applyLeaveMenu = menus.find(
    (menu) => menu.path === "/apply-leave"
  );

  if (applyLeaveMenu) {
    setSelectedMenu(applyLeaveMenu);
  }
};

  const handleRoleChange = (role) => {
    setSelectedRole(role);
    setSelectedMenu(null);
  };

 
return (
  <div className={style.homeContainer}>

    <div className={style.homeLayout}>

      {/* Sidebar starts from the top */}
    <Sidebar
  menus={menus}
  selectedPath={selectedMenu?.path}
  onMenuSelect={handleMenuSelect}
  isOpen={isMobileMenuOpen}
  onClose={() => setIsMobileMenuOpen(false)}
/>

      {/* Header and content start after sidebar */}
      <div className={style.mainSection}>

       <Header
  roles={roles}
  selectedRole={selectedRole}
  onRoleChange={handleRoleChange}
  isMobileMenuOpen={isMobileMenuOpen}
  onMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
/>

        <main className={style.homeContent}>
  {loading ? (
    <h2>Loading menus...</h2>
  ) : error ? (
    <h2>{error}</h2>
  ) : selectedMenu?.path === "/apply-leave" ? (
    <ApplyLeave
      onBack={() => setSelectedMenu(null)}
    />
  ) : selectedMenu?.path === "/leave-request" ? (
    <LeaveRequests
      onBack={() => setSelectedMenu(null)}
      onApplyLeave={handleApplyLeave}
    />
    ) : selectedMenu?.path === "/leave-balance" ? (
  <LeaveBalance
    onBack={() => setSelectedMenu(null)}
  />
) : selectedMenu?.path === "/leave-review" &&
  selectedRole === "Supervisor" ? (
  <PendingRequests />
) : (
  <h2>HOME PAGE</h2>
)}
</main>

      </div>
    </div>
  </div>
);

}

export default Home;