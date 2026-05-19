import React, { useState, useEffect } from "react";
import { Bar, Line } from "react-chartjs-2";
import {
  Chart as ChartJS, CategoryScale, LinearScale, BarElement,
  PointElement, LineElement, Title, Tooltip, Legend, ArcElement,
} from "chart.js";
import { analyticsService } from "../../services/analyticsService";
import { formatCurrency } from "../../utils/helpers";

ChartJS.register(CategoryScale, LinearScale, BarElement, PointElement, LineElement, ArcElement, Title, Tooltip, Legend);

const SalesAnalytics = () => {
  const [salesData, setSalesData] = useState(null);
  const [loading, setLoading]     = useState(true);
  const [chartType, setChartType] = useState("bar");
  const [error, setError]         = useState(false);

  useEffect(() => { fetchSalesData(); }, []);

  const fetchSalesData = async () => {
    try {
      const data = await analyticsService.getSalesAnalytics();
      setSalesData(data);
    } catch (err) {
      console.error("Error fetching sales analytics:", err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  const getChartData = () => {
    if (!salesData?.dailySales || salesData.dailySales.length === 0) return null;
    const labels = salesData.dailySales.map((item) => {
      const date = new Date(item[0]);
      return date.toLocaleDateString("en-LK", { month: "short", day: "numeric" });
    });
    const values = salesData.dailySales.map((item) => parseFloat(item[1]) || 0);
    return {
      labels,
      datasets: [{
        label: "Daily Sales (LKR)",
        data: values,
        backgroundColor: "rgba(26,122,74,0.5)",
        borderColor: "#1a7a4a",
        borderWidth: 2,
        fill: chartType === "line",
      }],
    };
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: "top" },
      title: { display: true, text: "Sales Revenue — Real Data" },
    },
    scales: {
      y: { beginAtZero: true, ticks: { callback: (v) => formatCurrency(v) } },
    },
  };

  const calculateGrowth = () => {
    if (!salesData?.dailySales || salesData.dailySales.length < 2) return 0;
    const recent   = parseFloat(salesData.dailySales[salesData.dailySales.length - 1][1]);
    const previous = parseFloat(salesData.dailySales[salesData.dailySales.length - 2][1]);
    if (previous === 0) return 0;
    return (((recent - previous) / previous) * 100).toFixed(1);
  };

  if (loading) return <div className="analytics-loading">Loading sales analytics...</div>;

  if (error || !salesData) {
    return (
      <div className="analytics-card">
        <h2>Sales Analytics</h2>
        <div style={{ textAlign: "center", padding: "3rem", color: "#6b7280" }}>
          <div style={{ fontSize: "3rem" }}>📊</div>
          <p>Could not load sales data. Make sure all backend services are running.</p>
        </div>
      </div>
    );
  }

  const chartData = getChartData();
  const growth    = calculateGrowth();
  const avgOrderValue = salesData.totalOrders > 0
    ? (salesData.totalRevenue / salesData.totalOrders) : 0;

  return (
    <div className="analytics-card">
      <div className="analytics-header">
        <h2>Sales Analytics</h2>
        <select value={chartType} onChange={(e) => setChartType(e.target.value)} className="chart-type-select">
          <option value="bar">Bar Chart</option>
          <option value="line">Line Chart</option>
        </select>
      </div>

      <div className="analytics-summary">
        <div className="summary-item">
          <h3>Total Revenue</h3>
          <p className="summary-value">{formatCurrency(salesData?.totalRevenue || 0)}</p>
          {growth !== 0 && (
            <span className={`growth-indicator ${growth >= 0 ? "positive" : "negative"}`}>
              {growth >= 0 ? "↗" : "↘"} {Math.abs(growth)}% vs yesterday
            </span>
          )}
        </div>
        <div className="summary-item">
          <h3>Total Orders</h3>
          <p className="summary-value">{salesData?.totalOrders?.toLocaleString() || "0"}</p>
        </div>
        <div className="summary-item">
          <h3>Avg Order Value</h3>
          <p className="summary-value">{formatCurrency(avgOrderValue)}</p>
        </div>
      </div>

      <div className="chart-container">
        {chartData ? (
          <div className="chart-wrapper">
            {chartType === "bar"
              ? <Bar  data={chartData} options={chartOptions} />
              : <Line data={chartData} options={chartOptions} />}
          </div>
        ) : (
          <div style={{ textAlign: "center", padding: "3rem", color: "#6b7280" }}>
            <div style={{ fontSize: "3rem" }}>📊</div>
            <p>No sales data yet. Chart will appear once orders are placed.</p>
          </div>
        )}
      </div>

      {salesData?.orderStatusDistribution && salesData.orderStatusDistribution.length > 0 && (
        <div className="status-distribution">
          <h3>Order Status Distribution</h3>
          <div className="status-grid">
            {salesData.orderStatusDistribution.map((item, index) => (
              <div key={index} className="status-item">
                <div className="status-info">
                  <span className="status-name">{item[0]}</span>
                  <span className="status-count">{item[1]} orders</span>
                </div>
                <div className="status-bar">
                  <div className="status-fill" style={{
                    width: `${salesData.totalOrders > 0 ? (item[1] / salesData.totalOrders) * 100 : 0}%`,
                    backgroundColor: getStatusColor(item[0]),
                  }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

const getStatusColor = (status) => ({
  DELIVERED: "#28a745", SHIPPED: "#fd7e14", PROCESSING: "#1a7a4a",
  PENDING: "#6c757d", CANCELLED: "#dc3545", REFUNDED: "#6f42c1",
}[status] || "#6c757d");

export default SalesAnalytics;
