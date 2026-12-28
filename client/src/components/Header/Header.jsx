import { useMsal } from "@azure/msal-react";
import { UserCircle, Menu, X } from "lucide-react";
import style from "../Header/Header.module.css"
import logo from "../../assets/3.png"

function Header({
  roles = [],
  selectedRole,
  onRoleChange,
  isMobileMenuOpen,
  onMenuToggle
}) {
  const {instance} = useMsal();

  const account = instance.getActiveAccount();

  const employeeName = account?.name || account?.username || "Employee";

  return (
    <header className={style.appHeader}>

      <div className={style.headerBrand}>
        <div >
            <img src={logo} className={style.companyLogo} />
        </div>
        <h3>LEAVE MANAGEMENT</h3>
      </div>


      {roles.length > 1 && roles.some(role => ["Supervisor", "HR"].includes(role)) && (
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
<div className={style.employeeProfile}>
  <UserCircle size={25} />
  <span>{employeeName}</span>
</div>
<button
  type="button"
  className={style.mobileMenuButton}
  onClick={onMenuToggle}
  aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
>
  {isMobileMenuOpen ? <X size={25} /> : <Menu size={25} />}
</button>
    </header>
  );
}

export default Header;
