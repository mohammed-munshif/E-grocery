package com.ecommerce.product;

import com.ecommerce.product.entity.Product;
import com.ecommerce.product.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private ProductRepository productRepository;

    @Override
    public void run(String... args) throws Exception {
        // Only seed if products table is empty
        if (productRepository.count() > 0) {
            return;
        }

        Object[][] products = {
            // name, description, price, stockQty, category, imageUrl, unit
            {"Fresh Tomatoes", "Locally grown, juicy red tomatoes. Perfect for curries, salads, and sambol. Rich in vitamin C and antioxidants.", 180, 120, "Vegetables", "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=400&h=400&fit=crop&auto=format", "1 kg"},
            {"Green Beans (Bonchi)", "Tender, crisp green beans freshly harvested. Great for stir-fry and Sri Lankan bean curry.", 220, 80, "Vegetables", "https://images.unsplash.com/photo-1567375698348-5d9d5ae99de0?w=400&h=400&fit=crop&auto=format", "500 g"},
            {"Carrot", "Fresh orange carrots, perfect for soups, salads, and cooking. High in beta-carotene and fiber.", 160, 100, "Vegetables", "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=400&h=400&fit=crop&auto=format", "500 g"},
            {"Broccoli", "Fresh green broccoli florets, packed with vitamins K and C. Ideal for stir-fry and steam cooking.", 350, 60, "Vegetables", "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=400&h=400&fit=crop&auto=format", "500 g"},
            {"Eggplant (Wambatu)", "Fresh purple eggplant, ideal for Sri Lankan wambatu moju and curries.", 140, 90, "Vegetables", "https://images.unsplash.com/photo-1598512752271-33f913a5af13?w=400&h=400&fit=crop&auto=format", "500 g"},
            {"Leeks", "Fresh leeks with a mild, sweet flavor. Commonly used in Sri Lankan leek tempered curry.", 120, 70, "Vegetables", "https://images.unsplash.com/photo-1617854818583-09e7f077a156?w=400&h=400&fit=crop&auto=format", "250 g"},
            {"Pumpkin (Wattakka)", "Fresh orange pumpkin, sweet and nutritious. Used in Sri Lankan coconut milk curries.", 90, 50, "Vegetables", "https://images.unsplash.com/photo-1570586437263-ab629fccc818?w=400&h=400&fit=crop&auto=format", "1 kg"},
            {"Red Onion", "Pungent and flavorful Sri Lankan red onions, essential for cooking curries, sambols, and salads.", 200, 150, "Vegetables", "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400&h=400&fit=crop&auto=format", "500 g"},
            {"Garlic", "Fresh white garlic bulbs. A staple in Sri Lankan cooking, rich in antibacterial properties.", 250, 200, "Vegetables", "https://images.unsplash.com/photo-1615484477778-ca3b77940c25?w=400&h=400&fit=crop&auto=format", "250 g"},
            {"Capsicum (Bell Pepper)", "Colorful fresh bell peppers - red, yellow and green mix. Great for stir fries and salads.", 280, 75, "Vegetables", "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=400&h=400&fit=crop&auto=format", "3 pcs"},
            {"Bitter Gourd (Karavila)", "Fresh bitter gourd, known for its health benefits including blood sugar regulation.", 160, 60, "Vegetables", "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=400&h=400&fit=crop&auto=format", "500 g"},
            {"Spinach (Nivithi)", "Fresh green spinach leaves, tender and iron-rich. Perfect for curries and stir fry.", 100, 90, "Vegetables", "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400&h=400&fit=crop&auto=format", "250 g"},
            {"Bananas (Ambul Kesel)", "Sweet and ripe Sri Lankan ambul kesel bananas. Rich in potassium and natural energy.", 120, 200, "Fruits", "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400&h=400&fit=crop&auto=format", "1 kg (~6 pcs)"},
            {"Watermelon", "Refreshing, sweet seedless watermelon. A perfect summer treat, full of hydration.", 350, 30, "Fruits", "https://images.unsplash.com/photo-1563114773-84221bd62daa?w=400&h=400&fit=crop&auto=format", "Whole (~3 kg)"},
            {"Mango (Rata Amba)", "Juicy, sweet Sri Lankan rata amba mangoes. Seasonal and aromatic with a rich tropical taste.", 380, 80, "Fruits", "https://images.unsplash.com/photo-1519096845289-95806ee03a1a?w=400&h=400&fit=crop&auto=format", "1 kg (~4 pcs)"},
            {"Papaya", "Fresh ripe papaya, sweet with a buttery texture. High in vitamin A, C and digestive enzymes.", 200, 40, "Fruits", "https://images.unsplash.com/photo-1617306963892-3b0fe4f0b64c?w=400&h=400&fit=crop&auto=format", "Whole (~1 kg)"},
            {"Pineapple", "Sweet and tangy fresh pineapple. Great for juicing, fruit salads, and desserts.", 280, 55, "Fruits", "https://images.unsplash.com/photo-1550258987-190a2d41a8ba?w=400&h=400&fit=crop&auto=format", "1 whole"},
            {"Avocado", "Creamy, ripe Hass avocados. Perfect for toast, salads, and smoothies. Rich in healthy fats.", 450, 50, "Fruits", "https://images.unsplash.com/photo-1519162808019-7de1683fa2ad?w=400&h=400&fit=crop&auto=format", "2 pcs"},
            {"Strawberries", "Fresh, sweet strawberries from Nuwara Eliya. Great for desserts, smoothies, and snacking.", 520, 40, "Fruits", "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=400&h=400&fit=crop&auto=format", "250 g punnet"},
            {"Rambutan", "Sweet and juicy tropical rambutans. A beloved seasonal Sri Lankan fruit.", 290, 70, "Fruits", "https://images.unsplash.com/photo-1638868234596-cf9d3b3ad3a2?w=400&h=400&fit=crop&auto=format", "500 g"},
            {"Pomegranate", "Ruby-red pomegranates, bursting with antioxidants and sweet-tart arils.", 420, 35, "Fruits", "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=400&h=400&fit=crop&auto=format", "2 pcs"},
            {"Grapes (Red Seedless)", "Fresh imported red seedless grapes. Sweet and crunchy, perfect for snacking.", 680, 45, "Fruits", "https://images.unsplash.com/photo-1515023115689-589c33041d3c?w=400&h=400&fit=crop&auto=format", "500 g"},
            {"Fresh Milk (Anchor)", "Full-cream fresh pasteurized milk from Anchor. Essential for daily nutrition.", 320, 100, "Dairy & Eggs", "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400&h=400&fit=crop&auto=format", "1 L"},
            {"Farm Fresh Eggs", "Free-range farm fresh eggs. Rich in protein and perfect for cooking and baking.", 480, 200, "Dairy & Eggs", "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=400&h=400&fit=crop&auto=format", "10 pcs"},
            {"Buffalo Curd", "Authentic Sri Lankan buffalo curd, thick and creamy. Serve with kithul treacle.", 290, 60, "Dairy & Eggs", "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=400&fit=crop&auto=format", "400 g"},
            {"Samba Rice", "Premium quality Sri Lankan samba rice. The most popular daily rice variety in Sri Lanka.", 380, 150, "Rice & Grains", "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&h=400&fit=crop&auto=format", "1 kg"},
            {"Red Raw Rice", "Traditional Sri Lankan red raw rice, high in fiber. A nutritious, wholesome choice.", 340, 100, "Rice & Grains", "https://images.unsplash.com/photo-1536304929831-ee1ca9d44906?w=400&h=400&fit=crop&auto=format", "1 kg"},
            {"King Coconut (Thambili)", "Fresh King Coconut water, a natural electrolyte-rich drink. Sri Lanka's prized orange coconut.", 120, 60, "Beverages", "https://images.unsplash.com/photo-1587049016823-69ef9d68bd44?w=400&h=400&fit=crop&auto=format", "1 coconut"},
            {"Fresh Orange Juice", "Cold-pressed fresh orange juice, no preservatives. Full of natural vitamin C.", 380, 40, "Beverages", "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=400&h=400&fit=crop&auto=format", "500 ml"},
            {"Ceylon Cinnamon", "Authentic true cinnamon sticks from Sri Lanka, the world's finest. A must-have spice.", 290, 90, "Spices & Condiments", "https://images.unsplash.com/photo-1599720840116-63a69cca78c4?w=400&h=400&fit=crop&auto=format", "50 g"},
            {"Turmeric Powder", "Pure, vibrant Sri Lankan turmeric powder. A powerful anti-inflammatory spice.", 160, 120, "Spices & Condiments", "https://images.unsplash.com/photo-1615485500704-8e990f9900f7?w=400&h=400&fit=crop&auto=format", "100 g"},
            {"Chocolate Chip Cookies", "Freshly baked crispy cookies loaded with chocolate chips. A family favourite snack.", 320, 50, "Snacks & Bakery", "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400&h=400&fit=crop&auto=format", "200 g pack"},
            {"Dishwash Liquid", "Concentrated dishwashing liquid with lemon scent. Cuts through grease effortlessly.", 280, 200, "Cleaning & Household", "https://images.unsplash.com/photo-1585421514738-01798e348b17?w=400&h=400&fit=crop&auto=format", "750 ml"},
            {"Virgin Coconut Oil", "Cold-pressed virgin coconut oil. Used for cooking, hair care, and skin moisturizing.", 680, 70, "Personal Care", "https://images.unsplash.com/photo-1620706857370-e1b9770e8bb1?w=400&h=400&fit=crop&auto=format", "500 ml"},
            {"Vitamin C Tablets", "Effervescent Vitamin C 1000mg tablets. Boosts immunity and fights free radicals.", 890, 80, "Medicines & Health", "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=400&fit=crop&auto=format", "20 tablets"},
        };

        for (Object[] data : products) {
            Product p = new Product();
            p.setName((String) data[0]);
            p.setDescription((String) data[1]);
            p.setPrice(new BigDecimal(String.valueOf(data[2])));
            p.setStockQuantity((Integer) data[3]);
            p.setCategory((String) data[4]);
            p.setImageUrl((String) data[5]);
            p.setUnit((String) data[6]);
            p.setActive(true);
            productRepository.save(p);
        }

        System.out.println("✅ Seeded " + products.length + " grocery products.");
    }
}
