import React from "react";
import { Link } from "react-router-dom";
import { formatCurrency, formatDateTime } from "../../utils/helpers";

const STATUS_COLORS = {
  DELIVERED: { bg: "#dcfce7", color: "#166534" },
  SHIPPED:   { bg: "#ffedd5", color: "#9a3412" },
  PROCESSING:{ bg: "#dbeafe", color: "#1e40af" },
  PENDING:   { bg: "#f3f4f6", color: "#374151" },
  CANCELLED: { bg: "#fee2e2", color: "#991b1b" },
  REFUNDED:  { bg: "#ede9fe", color: "#5b21b6" },
};

const RecentOrders = ({ orders }) => {
  const displayOrders = orders && orders.length > 0 ? orders.slice(0, 5) : [];

  return (
    <div className="recent-orders">
      <div className="recent-orders-header">
        <h3>Recent Orders</h3>
        <span className="orders-count">{displayOrders.length} orders</span>
      </div>

      <div className="orders-list">
        {displayOrders.length === 0 ? (
          <div className="no-orders" style={{ textAlign: "center", padding: "2rem", color: "#6b7280" }}>
            <div style={{ fontSize: "3rem", marginBottom: "0.5rem" }}>📋</div>
            <p style={{ fontWeight: 600 }}>No orders yet</p>
            <small>Orders will appear here once customers start placing them</small>
          </div>
        ) : (
          displayOrders.map((order) => {
            const statusStyle = STATUS_COLORS[order.status] || STATUS_COLORS.PENDING;
            return (
              <div key={order.id} className="order-item">
                <div className="order-main-info">
                  <div className="order-header">
                    <div className="order-id">Order #{order.id}</div>
                    <div className="order-date">{formatDateTime(order.createdAt)}</div>
                  </div>
                  <div className="order-customer">
                    <span className="customer-name">{order.customerName || "Unknown"}</span>
                    <span className="customer-email">{order.customerEmail || ""}</span>
                  </div>
                </div>
                <div className="order-details">
                  <div className="order-amount">{formatCurrency(order.totalAmount)}</div>
                  <div
                    className="order-status"
                    style={{
                      background: statusStyle.bg,
                      color: statusStyle.color,
                      padding: "0.25rem 0.75rem",
                      borderRadius: 50,
                      fontSize: "0.75rem",
                      fontWeight: 700,
                    }}
                  >
                    {order.status}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {orders && orders.length > 5 && (
        <div className="orders-footer" style={{ textAlign: "center", marginTop: "1rem" }}>
          <Link to="/orders" style={{ color: "#1a7a4a", fontWeight: 600, textDecoration: "none" }}>
            View All Orders ({orders.length}) →
          </Link>
        </div>
      )}
    </div>
  );
};

export default RecentOrders;
