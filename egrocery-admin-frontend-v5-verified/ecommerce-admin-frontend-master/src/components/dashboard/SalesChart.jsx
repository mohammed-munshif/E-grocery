import React, { useState, useEffect } from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS, CategoryScale, LinearScale,
  PointElement, LineElement, Title, Tooltip, Legend,
} from "chart.js";
import { analyticsService } from "../../services/analyticsService";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const SalesChart = () => {
  const [chartData, setChartData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [hasData, setHasData] = useState(false);

  useEffect(() => { fetchSalesData(); }, []);

  const fetchSalesData = async () => {
    try {
      const data = await analyticsService.getSalesAnalytics();
      if (data.dailySales && data.dailySales.length > 0) {
        const labels = data.dailySales.map((item) => {
          const date = new Date(item[0]);
          return date.toLocaleDateString("en-LK", { month: "short", day: "numeric" });
        });
        const values = data.dailySales.map((item) => parseFloat(item[1]) || 0);
        setChartData({
          labels,
          datasets: [{
            label: "Daily Sales (LKR)",
            data: values,
            borderColor: "#1a7a4a",
            backgroundColor: "rgba(26,122,74,0.1)",
            tension: 0.4,
            fill: true,
            pointBackgroundColor: "#1a7a4a",
            pointRadius: 5,
          }],
        });
        setHasData(true);
      } else {
        setHasData(false);
      }
    } catch (error) {
      console.error("Error fetching sales data:", error);
      setHasData(false);
    } finally {
      setLoading(false);
    }
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: "top" },
      title: { display: true, text: "Daily Sales — Real Data" },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: { callback: (v) => "LKR " + v.toLocaleString() },
      },
    },
  };

  if (loading) {
    return (
      <div className="chart-container">
        <h3>Sales Chart</h3>
        <div style={{ textAlign: "center", padding: "3rem", color: "#6b7280" }}>Loading...</div>
      </div>
    );
  }

  return (
    <div className="chart-container">
      <h3>Sales Chart</h3>
      {hasData ? (
        <Line data={chartData} options={options} />
      ) : (
        <div style={{ textAlign: "center", padding: "3rem", color: "#6b7280" }}>
          <div style={{ fontSize: "3rem", marginBottom: "0.5rem" }}>📊</div>
          <p style={{ fontWeight: 600 }}>No sales data yet</p>
          <small>Chart will show real data once customers place orders</small>
        </div>
      )}
    </div>
  );
};

export default SalesChart;
