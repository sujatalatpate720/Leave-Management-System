import style from "../Header/Header.module.css"
import logo from "../../assets/3.png"

function Header({ roles = [], selectedRole, onRoleChange }) {
  return (
    <header className={style.appHeader}>

      <div className={style.headerBrand}>
        <div >
            <img src={logo} className={style.companyLogo} />
        </div>
        <h3>LEAVE MANAGEMENT</h3>
      </div>

      {roles.some(role => ["Supervisor", "HR"].includes(role)) && (
  <div className={style.roleSwitcher}>
    <label htmlFor="roleSelect" style={{marginRight:"10px"}}>Switch Role:</label>

    <select
      id="roleSelect"
      value={selectedRole}
      onChange={(e) => onRoleChange(e.target.value)}
    >
      {roles.map((role) => (
        <option key={role} value={role}>
          {role}
        </option>
      ))}
    </select>
  </div>
)}

    </header>
  );
}

export default Header;
