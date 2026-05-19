import React, { useState, useEffect } from "react";
import { Doughnut, Bar } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, CategoryScale, LinearScale, BarElement, Tooltip, Legend } from "chart.js";
import { analyticsService } from "../../services/analyticsService";

ChartJS.register(ArcElement, CategoryScale, LinearScale, BarElement, Tooltip, Legend);

const ProductAnalytics = () => {
  const [productData, setProductData] = useState(null);
  const [loading, setLoading]         = useState(true);
  const [viewMode, setViewMode]       = useState("categories");
  const [error, setError]             = useState(false);

  useEffect(() => { fetchProductData(); }, []);

  const fetchProductData = async () => {
    try {
      const data = await analyticsService.getProductAnalytics();
      setProductData(data);
    } catch (err) {
      console.error("Error fetching product analytics:", err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  const getCategoryChartData = () => {
    if (!productData?.categoryDistribution || productData.categoryDistribution.length === 0) return null;
    return {
      labels: productData.categoryDistribution.map((item) => item[0]),
      datasets: [{
        data: productData.categoryDistribution.map((item) => item[1]),
        backgroundColor: ["#1a7a4a","#36A2EB","#FFCE56","#4BC0C0","#9966FF","#FF9F40","#FF6384","#C9CBCF"],
        borderWidth: 2, borderColor: "#fff",
      }],
    };
  };

  const getStockChartData = () => {
    if (!productData?.lowStockProducts || productData.lowStockProducts.length === 0) return null;
    return {
      labels: productData.lowStockProducts.map((item) => item.name),
      datasets: [{
        label: "Stock Quantity",
        data: productData.lowStockProducts.map((item) => item.stockQuantity),
        backgroundColor: productData.lowStockProducts.map((item) =>
          item.stockQuantity < 5 ? "#dc3545" : "#ffc107"
        ),
        borderWidth: 1,
      }],
    };
  };

  if (loading) return <div className="analytics-loading">Loading product analytics...</div>;

  if (error || !productData) {
    return (
      <div className="analytics-card">
        <h2>Product Analytics</h2>
        <div style={{ textAlign: "center", padding: "3rem", color: "#6b7280" }}>
          <div style={{ fontSize: "3rem" }}>📦</div>
          <p>Could not load product data. Make sure all backend services are running.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="analytics-card">
      <div className="analytics-header">
        <h2>Product Analytics</h2>
        <div className="view-toggle">
          <button className={`toggle-btn ${viewMode === "categories" ? "active" : ""}`} onClick={() => setViewMode("categories")}>Categories</button>
          <button className={`toggle-btn ${viewMode === "stock" ? "active" : ""}`} onClick={() => setViewMode("stock")}>Stock Levels</button>
        </div>
      </div>

      <div className="analytics-summary">
        <div className="summary-item">
          <h3>Total Products</h3>
          <p className="summary-value">{productData?.totalProducts?.toLocaleString() || "0"}</p>
        </div>
        <div className="summary-item">
          <h3>Categories</h3>
          <p className="summary-value">{productData?.categoryDistribution?.length || "0"}</p>
        </div>
        <div className="summary-item">
          <h3>Low Stock Items</h3>
          <p className="summary-value danger">{productData?.lowStockProducts?.length || "0"}</p>
        </div>
      </div>

      <div className="chart-container">
        {viewMode === "categories" ? (
          getCategoryChartData() ? (
            <div className="chart-wrapper">
              <Doughnut data={getCategoryChartData()} options={{ responsive: true, maintainAspectRatio: false, plugins: { legend: { position: "bottom" } } }} />
            </div>
          ) : (
            <div style={{ textAlign: "center", padding: "2rem", color: "#6b7280" }}>No category data available</div>
          )
        ) : (
          getStockChartData() ? (
            <div className="chart-wrapper">
              <Bar data={getStockChartData()} options={{ responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false }, title: { display: true, text: "Low Stock Products" } }, scales: { y: { beginAtZero: true, ticks: { stepSize: 1 } } } }} />
            </div>
          ) : (
            <div style={{ textAlign: "center", padding: "2rem", color: "#1a7a4a", fontWeight: 600 }}>✅ All products are well-stocked!</div>
          )
        )}
      </div>

      {viewMode === "categories" && productData?.categoryDistribution?.length > 0 && (
        <div className="category-breakdown">
          <h3>Category Breakdown</h3>
          <div className="category-list">
            {productData.categoryDistribution.map((item, index) => {
              const pct = ((item[1] / productData.totalProducts) * 100).toFixed(1);
              return (
                <div key={index} className="category-item">
                  <div className="category-info">
                    <span className="category-name">{item[0]}</span>
                    <span className="category-percentage">{pct}%</span>
                  </div>
                  <span className="category-count">{item[1]} products</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {viewMode === "stock" && productData?.lowStockProducts?.length > 0 && (
        <div className="low-stock-section">
          <h3>Low Stock Alert</h3>
          <div className="low-stock-list">
            {productData.lowStockProducts.map((product, index) => (
              <div key={index} className="low-stock-item">
                <div className="product-info">
                  <span className="product-name">{product.name}</span>
                  <span className="product-category">{product.category}</span>
                </div>
                <div className="stock-info">
                  <span className={`stock-quantity ${product.stockQuantity < 5 ? "critical" : "low"}`}>
                    {product.stockQuantity} left
                  </span>
                  <span className="stock-status">{product.stockQuantity < 5 ? "⚠️ Critical" : "Low Stock"}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductAnalytics;
