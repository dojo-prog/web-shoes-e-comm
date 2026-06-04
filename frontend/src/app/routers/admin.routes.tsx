import AdminDashboard from "../../pages/admin/AdminDashboard";
import AdminOrders from "../../pages/admin/AdminOrders";
import AdminProducts from "../../pages/admin/AdminProducts";

export const adminRoutes = [
  { index: true, element: <AdminDashboard /> },
  { path: "/admin/products", element: <AdminProducts /> },
  { path: "/admin/orders", element: <AdminOrders /> },
];
