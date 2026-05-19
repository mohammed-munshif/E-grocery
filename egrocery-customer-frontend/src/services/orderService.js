import api from "./api";

export const orderService = {

  // Create a new order — saves to database with customer ID
  createOrder: async (orderData) => {
    const response = await api.post("/orders", orderData);
    return response.data;
  },

  // Get all orders for a logged-in customer — used in Order History
  getOrderHistory: async (customerId) => {
    try {
      const response = await api.get(`/orders/customer/${customerId}`);
      return Array.isArray(response.data) ? response.data : [];
    } catch (error) {
      console.error("Failed to fetch order history:", error);
      return [];
    }
  },

  // Cancel a PENDING order
  cancelOrder: async (orderId) => {
    try {
      const response = await api.put(`/orders/${orderId}/status`, { status: "CANCELLED" });
      return response.data;
    } catch (error) {
      console.error("Failed to cancel order:", error);
      throw error;
    }
  },

  // Get single order by ID — used in Order Confirmation page
  getOrderById: async (orderId) => {
    try {
      const response = await api.get(`/orders/${orderId}`);
      return response.data;
    } catch (error) {
      console.error("Failed to fetch order:", error);
      return null;
    }
  },
};
