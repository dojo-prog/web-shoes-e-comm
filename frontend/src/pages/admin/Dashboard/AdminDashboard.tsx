import {
  BanknoteIcon,
  Package2Icon,
  SportShoeIcon,
  UserIcon,
} from "lucide-react";
import DashboardHeader from "./sections/DashboardHeader";
import DashboardSummaryCard from "./components/DashboardSummaryCard";
import RecentOrdersTable from "./components/RecentOrdersTable";
import useDashboardStore from "../../../features/dashboard/store/dashboard.store";
import { useEffect } from "react";

const AdminDashboard = () => {
  const { fetchDashboardSummary, summaryData } = useDashboardStore();
  const { total_sales, active_products, total_orders, active_users } =
    summaryData;

  useEffect(() => {
    fetchDashboardSummary();
  }, []);

  const summaryCards = [
    { title: "Total Sales", value: `₱${total_sales}`, Icon: BanknoteIcon },
    { title: "Active Products", value: active_products, Icon: SportShoeIcon },
    { title: "Total Orders", value: total_orders, Icon: Package2Icon },
    { title: "Active Users", value: active_users, Icon: UserIcon },
  ];

  return (
    <div className="w-full space-y-6">
      <DashboardHeader />

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {summaryCards.map((card) => (
          <DashboardSummaryCard
            key={card.title}
            title={card.title}
            value={card.value}
            Icon={card.Icon}
          />
        ))}
      </div>

      <RecentOrdersTable />
    </div>
  );
};

export default AdminDashboard;
