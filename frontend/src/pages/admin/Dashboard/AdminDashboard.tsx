import {
  BanknoteIcon,
  Package2Icon,
  SportShoeIcon,
  UserIcon,
} from "lucide-react";
import DashboardHeader from "./sections/DashboardHeader";
import DashboardSummaryCard from "./components/DashboardSummaryCard";
import RecentOrdersTable from "./components/RecentOrdersTable";

const summaryCards = [
  { title: "Total Sales", value: "₱123,430.00", Icon: BanknoteIcon },
  { title: "Active Products", value: "123", Icon: SportShoeIcon },
  { title: "Total Orders", value: "1240", Icon: Package2Icon },
  { title: "Active Users", value: "452", Icon: UserIcon },
];

const AdminDashboard = () => {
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
