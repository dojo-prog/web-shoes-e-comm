import { Outlet } from "react-router-dom";
import Sidebar from "../components/admin/Sidebar";

export const AdminLayout = () => {
  return (
    <div className="min-h-screen bg-white">
      <div className="flex h-screen">
        {/* Sidebar */}
        <aside className="w-64 shrink-0 border-r border-gray-200 bg-white">
          <Sidebar />
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto">
          <div className="mx-auto max-w-7xl px-8 py-8 lg:px-12 lg:py-10">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};
