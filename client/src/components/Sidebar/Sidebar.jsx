
import {
  CalendarPlus,
  FileText,
  Wallet,
  CalendarDays,
  ClipboardCheck,
  Search,
  History,
  Users,
  Settings,
  UserCheck
} from "lucide-react";

import style from "../Sidebar/Sidebar.module.css";

const iconMap = {
  "calendar-plus": CalendarPlus,
  "file-text": FileText,
  wallet: Wallet,
  calendar: CalendarDays,
  "clipboard-check": ClipboardCheck,
  search: Search,
  history: History,
  users: Users,
  settings: Settings,
  "calendar-days": CalendarDays,
  "user-check": UserCheck
};

function Sidebar({ menus = [], selectedPath, onMenuSelect, isOpen, onClose }) {
  return (
    <aside className={`${style.appSidebar} ${isOpen ? style.sidebarOpen : ""}`}>
      <nav className={style.sidebarMenu}>
        {menus.map((menu) => {
          const Icon = iconMap[menu.icon];

          return (
            <button
              key={menu.menuKey}
              type="button"
              className={`${style.sidebarMenuItem} ${
                selectedPath === menu.path ? style.active : ""
              }`}
            onClick={() => {
  onMenuSelect(menu);
  onClose();
}}
            >
              <span className={style.sidebarIcon}>
                {Icon && <Icon size={19} strokeWidth={2} />}
              </span>

              <span className={style.menuText}>
                {menu.menuName}
              </span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}

export default Sidebar;
