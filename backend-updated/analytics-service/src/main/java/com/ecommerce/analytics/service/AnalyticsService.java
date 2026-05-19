package com.ecommerce.analytics.service;

import com.ecommerce.analytics.dto.DashboardData;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.math.BigDecimal;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class AnalyticsService {

    @Autowired
    private RestTemplate restTemplate;

    public DashboardData getDashboardData() {
        try {
            Long totalOrders      = getTotalOrdersFromOrderService();
            BigDecimal totalRevenue = getTotalRevenueFromOrderService();
            Long totalCustomers   = getTotalCustomersFromUserService();
            Long totalProducts    = getTotalProductsFromProductService();

            BigDecimal averageOrderValue = BigDecimal.ZERO;
            if (totalOrders != null && totalOrders > 0 && totalRevenue != null) {
                averageOrderValue = totalRevenue.divide(BigDecimal.valueOf(totalOrders), 2, BigDecimal.ROUND_HALF_UP);
            }

            return new DashboardData(
                totalOrders    != null ? totalOrders    : 0L,
                totalRevenue   != null ? totalRevenue   : BigDecimal.ZERO,
                totalCustomers != null ? totalCustomers : 0L,
                totalProducts  != null ? totalProducts  : 0L,
                averageOrderValue,
                0.0
            );
        } catch (Exception e) {
            System.err.println("Analytics getDashboardData error: " + e.getMessage());
            return new DashboardData(0L, BigDecimal.ZERO, 0L, 0L, BigDecimal.ZERO, 0.0);
        }
    }

    public Map<String, Object> getSalesAnalytics() {
        Map<String, Object> analytics = new HashMap<>();
        try {
            Object[] dailySales = restTemplate.getForObject("http://localhost:8083/orders/daily-sales", Object[].class);
            analytics.put("dailySales", dailySales);

            Object[] orderStatus = restTemplate.getForObject("http://localhost:8083/orders/status-stats", Object[].class);
            analytics.put("orderStatusDistribution", orderStatus);

            analytics.put("totalRevenue", getTotalRevenueFromOrderService());
            analytics.put("totalOrders",  getTotalOrdersFromOrderService());
        } catch (Exception e) {
            System.err.println("getSalesAnalytics error: " + e.getMessage());
            analytics.put("dailySales", new Object[0]);
            analytics.put("orderStatusDistribution", new Object[0]);
            analytics.put("totalRevenue", BigDecimal.ZERO);
            analytics.put("totalOrders", 0L);
        }
        return analytics;
    }

    public Map<String, Object> getProductAnalytics() {
        Map<String, Object> analytics = new HashMap<>();
        try {
            Object[] categoryStats = restTemplate.getForObject(
                "http://localhost:8082/products/category-stats", Object[].class);
            analytics.put("categoryDistribution", categoryStats);

            Object[] lowStockProducts = restTemplate.getForObject(
                "http://localhost:8082/products/low-stock?threshold=10", Object[].class);
            analytics.put("lowStockProducts", lowStockProducts);

            analytics.put("totalProducts", getTotalProductsFromProductService());
        } catch (Exception e) {
            System.err.println("getProductAnalytics error: " + e.getMessage());
            analytics.put("categoryDistribution", new Object[0]);
            analytics.put("lowStockProducts", new Object[0]);
            analytics.put("totalProducts", 0L);
        }
        return analytics;
    }

    public Map<String, Object> getCustomerAnalytics() {
        Map<String, Object> analytics = new HashMap<>();
        try {
            analytics.put("totalCustomers", getTotalCustomersFromUserService());
            Object[] customers = restTemplate.getForObject(
                "http://localhost:8081/users/customers", Object[].class);
            analytics.put("customers", customers);
        } catch (Exception e) {
            System.err.println("getCustomerAnalytics error: " + e.getMessage());
            analytics.put("totalCustomers", 0L);
            analytics.put("customers", new Object[0]);
        }
        return analytics;
    }

    private Long getTotalOrdersFromOrderService() {
        try {
            return restTemplate.getForObject("http://localhost:8083/orders/count", Long.class);
        } catch (Exception e) { return 0L; }
    }

    private BigDecimal getTotalRevenueFromOrderService() {
        try {
            return restTemplate.getForObject("http://localhost:8083/orders/revenue", BigDecimal.class);
        } catch (Exception e) { return BigDecimal.ZERO; }
    }

    private Long getTotalCustomersFromUserService() {
        try {
            return restTemplate.getForObject("http://localhost:8081/users/customers/count", Long.class);
        } catch (Exception e) { return 0L; }
    }

    private Long getTotalProductsFromProductService() {
        try {
            return restTemplate.getForObject("http://localhost:8082/products/count", Long.class);
        } catch (Exception e) { return 0L; }
    }
}
