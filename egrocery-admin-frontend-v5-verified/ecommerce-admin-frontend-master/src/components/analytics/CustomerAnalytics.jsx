import React, { useState, useEffect } from "react";
import { analyticsService } from "../../services/analyticsService";
import { formatDate } from "../../utils/helpers";

const CustomerAnalytics = () => {
  const [customerData, setCustomerData] = useState(null);
  const [loading, setLoading]           = useState(true);
  const [error, setError]               = useState(false);

  useEffect(() => { fetchCustomerData(); }, []);

  const fetchCustomerData = async () => {
    try {
      const data = await analyticsService.getCustomerAnalytics();
      setCustomerData(data);
    } catch (err) {
      console.error("Error fetching customer analytics:", err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="analytics-loading">Loading customer analytics...</div>;

  if (error || !customerData) {
    return (
      <div className="analytics-card">
        <h2>Customer Analytics</h2>
        <div style={{ textAlign: "center", padding: "3rem", color: "#6b7280" }}>
          <div style={{ fontSize: "3rem" }}>👥</div>
          <p>Could not load customer data. Make sure all backend services are running.</p>
        </div>
      </div>
    );
  }

  const customers = customerData?.customers || [];
  const totalCustomers = customerData?.totalCustomers || customers.length || 0;

  return (
    <div className="analytics-card">
      <h2>Customer Analytics</h2>

      <div className="analytics-summary">
        <div className="summary-item">
          <h3>Total Customers</h3>
          <p className="summary-value">{totalCustomers.toLocaleString()}</p>
        </div>
        <div className="summary-item">
          <h3>Registered Users</h3>
          <p className="summary-value">{customers.length}</p>
        </div>
        <div className="summary-item">
          <h3>Status</h3>
          <p className="summary-value" style={{ color: "#1a7a4a", fontSize: "1.1rem" }}>
            ✅ Active
          </p>
        </div>
      </div>

      {customers.length > 0 ? (
        <div className="customers-section">
          <h3>All Customers ({customers.length})</h3>
          <div className="customers-list">
            {customers.map((customer, index) => (
              <div key={customer.id || index} className="customer-item">
                <div className="customer-avatar">
                  {customer.firstName?.charAt(0) || "?"}{customer.lastName?.charAt(0) || ""}
                </div>
                <div className="customer-info">
                  <div className="customer-name">
                    {customer.firstName} {customer.lastName}
                  </div>
                  <div className="customer-email">{customer.email}</div>
                  {customer.createdAt && (
                    <div className="customer-date">
                      Joined {formatDate(customer.createdAt)}
                    </div>
                  )}
                </div>
                <div className="customer-role-badge">{customer.role}</div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div style={{ textAlign: "center", padding: "2rem", color: "#6b7280" }}>
          <div style={{ fontSize: "3rem" }}>👥</div>
          <p>No customers registered yet.</p>
        </div>
      )}
    </div>
  );
};

export default CustomerAnalytics;
