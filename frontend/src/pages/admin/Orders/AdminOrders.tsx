import OrdersTable from "./components/OrdersTable";
import AdminOrdersHeader from "./sections/AdminOrdersHeader";

const AdminOrders = () => {
  return (
    <div className="h-full w-full">
      <AdminOrdersHeader />

      <OrdersTable />
    </div>
  );
};

export default AdminOrders;
