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
  const { totalSales, activeProducts, totalOrders, activeUsers } = summaryData;

  useEffect(() => {
    fetchDashboardSummary();
  }, []);

  const summaryCards = [
    { title: "Total Sales", value: `₱${totalSales}`, Icon: BanknoteIcon },
    { title: "Active Products", value: activeProducts, Icon: SportShoeIcon },
    { title: "Total Orders", value: totalOrders, Icon: Package2Icon },
    { title: "Active Users", value: activeUsers, Icon: UserIcon },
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
