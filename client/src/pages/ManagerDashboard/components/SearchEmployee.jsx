
import React, { useState } from "react";
import styles from "../ManagerDashboard.module.css";

function SearchEmployee() {
  const [employeeId, setEmployeeId] = useState("");

  const handleSearch = () => {
    // Employee search API will be connected later.
  };

  return (
    <div className={styles["search-employee"]}>
      <h2>Search Employee</h2>

      <p className={styles["search-subtitle"]}>
        Employee ID.
      </p>

      <div className={styles["employee-search-box"]}>
        <input type="text" id="employeeId" name="employeeId" placeholder="Enter Employee ID" value={employeeId}
                                  onChange={(e) => setEmployeeId(e.target.value)}/>

        <button onClick={handleSearch}>
          Search
        </button>
      </div>

      <div className={styles["employee-information"]}>
        <h3>Employee Information</h3>
      </div>
    </div>
  );
}

export default SearchEmployee;
