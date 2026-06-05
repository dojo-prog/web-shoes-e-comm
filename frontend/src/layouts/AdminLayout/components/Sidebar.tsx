import { LogOutIcon } from "lucide-react";
import AdminSidebarTab from "./AdminSidebarTab";
import useAuthStore from "../../../features/auth/store/auth.store";
import { adminRoutes } from "../../../app/routers/admin.routes";

const Sidebar = () => {
  const { logout } = useAuthStore();

  return (
    <div className="h-screen p-4 flex flex-col">
      <div className="mb-5">
        <h2 className="text-headline-md">DOJO STEP</h2>
        <p className="text-xs text-neutral-500">Store Manager</p>
      </div>

      {/* Tabs */}
      <div className="flex-1 flex flex-col space-y-1">
        {adminRoutes.map((t) => (
          <AdminSidebarTab key={t.title} item={t} />
        ))}
      </div>

      {/* Button Actions */}
      <div className="mt-4 border-t border-gray-200 pt-4">
        <button
          className="h-10 w-full px-4 flex items-center justify-start gap-2 rounded-md font-bold text-xs text-neutral-500 hover:bg-neutral-200 transition-colors duration-150 cursor-pointer"
          onClick={logout}
        >
          <LogOutIcon size={20} />
          Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
