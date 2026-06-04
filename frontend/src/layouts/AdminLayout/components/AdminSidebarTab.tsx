import { NavLink } from "react-router-dom";
import type { AdminTab } from "../../../types/admin.types";

interface SidebarTabProps {
  item: AdminTab;
}

const AdminSidebarTab = ({ item }: SidebarTabProps) => {
  return (
    <NavLink
      to={item.path}
      end={item.path === "/admin"}
      className={({ isActive }) =>
        `h-10 w-full px-4 flex items-center justify-start font-bold text-xs rounded-md transition-colors duration-150 ${
          isActive
            ? "bg-secondary text-on-secondary hover:bg-secondary-container"
            : "text-neutral-500 hover:bg-neutral-200"
        }`
      }
    >
      <item.Icon size={20} className="mr-2" />
      {item.title}
    </NavLink>
  );
};

export default AdminSidebarTab;
