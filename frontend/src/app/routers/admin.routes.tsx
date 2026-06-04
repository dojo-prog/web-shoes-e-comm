import AdminDashboard from "../../pages/admin/Dashboard/AdminDashboard";
import AdminOrders from "../../pages/admin/Orders/AdminOrders";
import AdminProducts from "../../pages/admin/Products/AdminProducts";

export const adminRoutes = [
  { index: true, element: <AdminDashboard /> },
  { path: "/admin/products", element: <AdminProducts /> },
  { path: "/admin/orders", element: <AdminOrders /> },
];
