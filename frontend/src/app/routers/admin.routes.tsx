import {
  BoxesIcon,
  ChartBarStacked,
  DicesIcon,
  LayoutDashboardIcon,
  SportShoeIcon,
} from "lucide-react";
import AdminDashboard from "../../pages/admin/Dashboard/AdminDashboard";
import AdminOrders from "../../pages/admin/Orders/AdminOrders";
import AdminProducts from "../../pages/admin/Products/AdminProducts";
import AdminBrands from "../../pages/admin/Brands/AdminBrands";
import AdminCategories from "../../pages/admin/Category/AdminCategories";

export const adminRoutes = [
  {
    index: true,
    path: "/admin",
    element: <AdminDashboard />,
    title: "Dashboard",
    Icon: LayoutDashboardIcon,
  },
  {
    path: "/admin/brands",
    element: <AdminBrands />,
    title: "Brands",
    Icon: DicesIcon,
  },
  {
    path: "/admin/categories",
    element: <AdminCategories />,
    title: "Categories",
    Icon: ChartBarStacked,
  },
  {
    path: "/admin/products",
    element: <AdminProducts />,
    title: "Products",
    Icon: SportShoeIcon,
  },
  {
    path: "/admin/orders",
    element: <AdminOrders />,
    title: "Orders",
    Icon: BoxesIcon,
  },
];
