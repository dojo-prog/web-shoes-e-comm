import { BellIcon, User2Icon } from "lucide-react";

const DashboardHeader = () => {
  return (
    <header className="flex items-center justify-between mb-6">
      {/* Title */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Overview</h1>
        <p className="mt-1 text-sm text-gray-500">
          Welcome back, Administrator. Here's your store status today.
        </p>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-6">
        {/* Notifications */}
        <button className="relative flex h-10 w-10 items-center justify-center rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
          <BellIcon size={20} />

          <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-red-500" />
        </button>

        <div className="h-8 w-px bg-gray-200" />

        {/* Profile */}
        <button className="flex items-center gap-3 rounded-lg p-2 hover:bg-gray-100 transition-colors cursor-pointer">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary">
            <User2Icon size={18} className="text-on-secondary" />
          </div>

          <div className="text-left">
            <p className="text-sm font-semibold">Admin Profile</p>
            <p className="text-xs text-gray-500">Store Manager</p>
          </div>
        </button>
      </div>
    </header>
  );
};

export default DashboardHeader;
