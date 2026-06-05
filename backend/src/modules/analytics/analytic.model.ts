import * as productModel from "../products/product.model";
import * as orderModel from "../orders/order.model";
import { DashboardSummary } from "@web-shoes-e-comm/shared/dist";

export const findDashboardSummary = async (): Promise<DashboardSummary> => {
  const orders = await orderModel.findAll();
  const total_sales = orders.reduce(
    (sum, item) => Number(item.total_amount) + sum,
    0,
  );

  const active_products = await productModel.count({ status: "active" });
  const total_orders = await orderModel.count({});

  // TODO fetch real
  const active_users = 0;

  return {
    total_sales,
    active_products,
    total_orders,
    active_users,
  };
};
