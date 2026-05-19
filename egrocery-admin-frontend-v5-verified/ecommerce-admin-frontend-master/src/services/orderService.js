import api from "./api";

export const orderService = {

  // Get ALL orders — used by admin Orders page
  getAllOrders: async () => {
    try {
      const response = await api.get("/orders");
      return response.data;
    } catch (error) {
      console.error("Failed to fetch orders:", error);
      return [];
    }
  },

  // Get a single order by ID
  getOrderById: async (orderId) => {
    try {
      const response = await api.get(`/orders/${orderId}`);
      return response.data;
    } catch (error) {
      console.error("Failed to fetch order:", error);
      throw error;
    }
  },

  // Get orders for a specific customer
  getCustomerOrders: async (customerId) => {
    try {
      const response = await api.get(`/orders/customer/${customerId}`);
      return response.data;
    } catch (error) {
      console.error("Failed to fetch customer orders:", error);
      return [];
    }
  },

  // Update order status — used by admin Orders page
  updateOrderStatus: async (orderId, status) => {
    try {
      const response = await api.put(`/orders/${orderId}/status`, { status });
      return response.data;
    } catch (error) {
      console.error("Failed to update order status:", error);
      throw error;
    }
  },

  // Get orders filtered by status
  getOrdersByStatus: async (status) => {
    try {
      const response = await api.get(`/orders/status/${status}`);
      return response.data;
    } catch (error) {
      console.error("Failed to fetch orders by status:", error);
      return [];
    }
  },

  // Get order count
  getOrderCount: async () => {
    try {
      const response = await api.get("/orders/count");
      return response.data;
    } catch (error) {
      console.error("Failed to fetch order count:", error);
      return 0;
    }
  },

  // Get total revenue
  getTotalRevenue: async () => {
    try {
      const response = await api.get("/orders/revenue");
      return response.data;
    } catch (error) {
      console.error("Failed to fetch revenue:", error);
      return 0;
    }
  },
};
