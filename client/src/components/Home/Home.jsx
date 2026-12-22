
import { useState, useEffect } from "react";

import Header from "../Header/Header";
import Sidebar from "../Sidebar/Sidebar";

import style from "../Home/Home.module.css";

function Home() {
  // Temporary roles for testing
  const roles = ["Employee", "Supervisor", "HR"];

  const [selectedRole, setSelectedRole] = useState("Employee");
  const [selectedMenu, setSelectedMenu] = useState(null);

  const [menus, setMenus] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMenus = async () => {
      try {
        setLoading(true);
        setError("");
        setMenus([]);

        const response = await fetch(
          `http://localhost:5000/api/menus?role=${encodeURIComponent(selectedRole)}`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch menus");
        }

        const data = await response.json();

        setMenus(data.menus || []);
      } catch (error) {
        console.error("Menu API error:", error);
        setError("Unable to load menus. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchMenus();
  }, [selectedRole]);

  const handleMenuSelect = (menu) => {
    setSelectedMenu(menu);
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
      />

      {/* Header and content start after sidebar */}
      <div className={style.mainSection}>

        <Header
          roles={roles}
          selectedRole={selectedRole}
          onRoleChange={handleRoleChange}
        />

        <main className={style.homeContent}>
          {loading ? (
            <h2>Loading menus...</h2>
          ) : error ? (
            <h2>{error}</h2>
          ) : selectedMenu ? (
            <h2>{selectedMenu.menuName}</h2>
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