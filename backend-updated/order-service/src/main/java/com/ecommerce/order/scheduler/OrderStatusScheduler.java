package com.ecommerce.order.scheduler;

import com.ecommerce.order.entity.Order;
import com.ecommerce.order.entity.OrderStatus;
import com.ecommerce.order.repository.OrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;
import java.util.List;

/**
 * Automatically advances order statuses to simulate real order processing.
 *
 * Timeline after order is placed:
 *   1 minute  — PENDING    to PROCESSING  (items being picked and packed)
 *   3 minutes — PROCESSING to SHIPPED     (driver has picked up the order)
 *   4 minutes — SHIPPED    to DELIVERED   (order arrived at customer door)
 */
@Component
public class OrderStatusScheduler {

    @Autowired
    private OrderRepository orderRepository;

    @Scheduled(fixedDelay = 60000)
    public void progressOrderStatuses() {
        LocalDateTime now = LocalDateTime.now();

        // PENDING → PROCESSING after 1 minute
        List<Order> pendingOrders = orderRepository.findByStatus(OrderStatus.PENDING);
        for (Order order : pendingOrders) {
            if (order.getCreatedAt() != null &&
                order.getCreatedAt().isBefore(now.minusMinutes(1))) {
                order.setStatus(OrderStatus.PROCESSING);
                order.setUpdatedAt(now);
                orderRepository.save(order);
                System.out.println("✅ Order #" + order.getId() + " advanced to PROCESSING");
            }
        }

        // PROCESSING → SHIPPED after 3 minutes in PROCESSING
        List<Order> processingOrders = orderRepository.findByStatus(OrderStatus.PROCESSING);
        for (Order order : processingOrders) {
            if (order.getUpdatedAt() != null &&
                order.getUpdatedAt().isBefore(now.minusMinutes(3))) {
                order.setStatus(OrderStatus.SHIPPED);
                order.setUpdatedAt(now);
                orderRepository.save(order);
                System.out.println("🚚 Order #" + order.getId() + " advanced to SHIPPED");
            }
        }

        // SHIPPED → DELIVERED after 4 minutes in SHIPPED
        List<Order> shippedOrders = orderRepository.findByStatus(OrderStatus.SHIPPED);
        for (Order order : shippedOrders) {
            if (order.getUpdatedAt() != null &&
                order.getUpdatedAt().isBefore(now.minusMinutes(4))) {
                order.setStatus(OrderStatus.DELIVERED);
                order.setUpdatedAt(now);
                orderRepository.save(order);
                System.out.println("🏠 Order #" + order.getId() + " advanced to DELIVERED");
            }
        }
    }
}
