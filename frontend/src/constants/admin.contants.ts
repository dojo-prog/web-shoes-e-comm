import { BoxesIcon, LayoutDashboardIcon, SportShoeIcon } from "lucide-react";
import type { AdminTab } from "../types/admin.types";

export const sidebarTabs: AdminTab[] = [
  { title: "Dashboard", Icon: LayoutDashboardIcon, path: "/admin" },
  { title: "Products", Icon: SportShoeIcon, path: "/admin/products" },
  { title: "Orders", Icon: BoxesIcon, path: "/admin/orders" },
];
