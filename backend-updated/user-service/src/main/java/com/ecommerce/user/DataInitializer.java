package com.ecommerce.user;

import com.ecommerce.user.entity.Role;
import com.ecommerce.user.entity.User;
import com.ecommerce.user.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Override
    public void run(String... args) throws Exception {
        // Seed default admin user if none exists
        if (userRepository.findByEmail("admin@egrocery.lk").isEmpty()) {
            User admin = new User();
            admin.setFirstName("Admin");
            admin.setLastName("User");
            admin.setEmail("admin@egrocery.lk");
            admin.setPassword("admin123");   // Plain-text; swap for BCrypt in production
            admin.setRole(Role.ADMIN);
            userRepository.save(admin);
            System.out.println("✅ Default admin seeded — email: admin@egrocery.lk  password: admin123");
        }

        // Seed a demo customer so order history is testable
        if (userRepository.findByEmail("customer@egrocery.lk").isEmpty()) {
            User customer = new User();
            customer.setFirstName("Demo");
            customer.setLastName("Customer");
            customer.setEmail("customer@egrocery.lk");
            customer.setPassword("customer123");
            customer.setRole(Role.CUSTOMER);
            userRepository.save(customer);
            System.out.println("✅ Demo customer seeded  — email: customer@egrocery.lk  password: customer123");
        }
    }
}
