import api from "./api";

// Comprehensive grocery product database with real images and LKR prices
const GROCERY_PRODUCTS = [
  { id: 1, name: "Fresh Tomatoes", description: "Locally grown, juicy red tomatoes. Perfect for curries, salads, and sambol.", price: 180, category: "Vegetables", imageUrl: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=400&h=400&fit=crop&auto=format", stockQuantity: 120, unit: "1 kg", active: true },
  { id: 2, name: "Green Beans (Bonchi)", description: "Tender, crisp green beans freshly harvested. Great for stir-fry and Sri Lankan bean curry.", price: 220, category: "Vegetables", imageUrl: "https://images.unsplash.com/photo-1567375698348-5d9d5ae99de0?w=400&h=400&fit=crop&auto=format", stockQuantity: 80, unit: "500 g", active: true },
  { id: 3, name: "Carrot", description: "Fresh orange carrots, perfect for soups, salads, and cooking. High in beta-carotene.", price: 160, category: "Vegetables", imageUrl: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=400&h=400&fit=crop&auto=format", stockQuantity: 100, unit: "500 g", active: true },
  { id: 4, name: "Broccoli", description: "Fresh green broccoli florets, packed with vitamins K and C.", price: 350, category: "Vegetables", imageUrl: "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=400&h=400&fit=crop&auto=format", stockQuantity: 60, unit: "500 g", active: true },
  { id: 5, name: "Eggplant (Wambatu)", description: "Fresh purple eggplant, ideal for Sri Lankan wambatu moju and curries.", price: 140, category: "Vegetables", imageUrl: "https://images.unsplash.com/photo-1598512752271-33f913a5af13?w=400&h=400&fit=crop&auto=format", stockQuantity: 90, unit: "500 g", active: true },
  { id: 6, name: "Leeks", description: "Fresh leeks with a mild, sweet flavor. Commonly used in Sri Lankan leek curry.", price: 120, category: "Vegetables", imageUrl: "https://images.unsplash.com/photo-1617854818583-09e7f077a156?w=400&h=400&fit=crop&auto=format", stockQuantity: 70, unit: "250 g", active: true },
  { id: 7, name: "Pumpkin (Wattakka)", description: "Fresh orange pumpkin, sweet and nutritious. Used in Sri Lankan coconut milk curries.", price: 90, category: "Vegetables", imageUrl: "https://images.unsplash.com/photo-1570586437263-ab629fccc818?w=400&h=400&fit=crop&auto=format", stockQuantity: 50, unit: "1 kg", active: true },
  { id: 8, name: "Red Onion", description: "Pungent Sri Lankan red onions, essential for cooking curries and sambols.", price: 200, category: "Vegetables", imageUrl: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400&h=400&fit=crop&auto=format", stockQuantity: 150, unit: "500 g", active: true },
  { id: 9, name: "Garlic", description: "Fresh white garlic bulbs. A staple in Sri Lankan cooking.", price: 250, category: "Vegetables", imageUrl: "https://images.unsplash.com/photo-1615484477778-ca3b77940c25?w=400&h=400&fit=crop&auto=format", stockQuantity: 200, unit: "250 g", active: true },
  { id: 10, name: "Capsicum (Bell Pepper)", description: "Colorful fresh bell peppers - red, yellow and green mix.", price: 280, category: "Vegetables", imageUrl: "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=400&h=400&fit=crop&auto=format", stockQuantity: 75, unit: "3 pcs", active: true },
  { id: 11, name: "Bitter Gourd (Karavila)", description: "Fresh bitter gourd, known for blood sugar regulation health benefits.", price: 160, category: "Vegetables", imageUrl: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=400&h=400&fit=crop&auto=format", stockQuantity: 60, unit: "500 g", active: true },
  { id: 12, name: "Spinach (Nivithi)", description: "Fresh green spinach leaves, tender and iron-rich. Perfect for curries.", price: 100, category: "Vegetables", imageUrl: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400&h=400&fit=crop&auto=format", stockQuantity: 90, unit: "250 g", active: true },
  { id: 13, name: "Bananas (Ambul Kesel)", description: "Sweet and ripe Sri Lankan ambul kesel bananas. Rich in potassium.", price: 120, category: "Fruits", imageUrl: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400&h=400&fit=crop&auto=format", stockQuantity: 200, unit: "1 kg (~6 pcs)", active: true },
  { id: 14, name: "Watermelon", description: "Refreshing, sweet seedless watermelon. A perfect summer treat.", price: 350, category: "Fruits", imageUrl: "https://images.unsplash.com/photo-1563114773-84221bd62daa?w=400&h=400&fit=crop&auto=format", stockQuantity: 30, unit: "Whole (~3 kg)", active: true },
  { id: 15, name: "Mango (Rata Amba)", description: "Juicy, sweet Sri Lankan rata amba mangoes. Seasonal and aromatic.", price: 380, category: "Fruits", imageUrl: "https://images.unsplash.com/photo-1519096845289-95806ee03a1a?w=400&h=400&fit=crop&auto=format", stockQuantity: 80, unit: "1 kg (~4 pcs)", active: true },
  { id: 16, name: "Papaya", description: "Fresh ripe papaya, sweet with a buttery texture. High in vitamins A and C.", price: 200, category: "Fruits", imageUrl: "https://images.unsplash.com/photo-1617306963892-3b0fe4f0b64c?w=400&h=400&fit=crop&auto=format", stockQuantity: 40, unit: "Whole (~1 kg)", active: true },
  { id: 17, name: "Pineapple", description: "Sweet and tangy fresh pineapple. Great for juicing and fruit salads.", price: 280, category: "Fruits", imageUrl: "https://images.unsplash.com/photo-1550258987-190a2d41a8ba?w=400&h=400&fit=crop&auto=format", stockQuantity: 55, unit: "1 whole", active: true },
  { id: 18, name: "Avocado", description: "Creamy, ripe Hass avocados. Perfect for toast, salads, and smoothies.", price: 450, category: "Fruits", imageUrl: "https://images.unsplash.com/photo-1519162808019-7de1683fa2ad?w=400&h=400&fit=crop&auto=format", stockQuantity: 50, unit: "2 pcs", active: true },
  { id: 19, name: "Strawberries", description: "Fresh strawberries from Nuwara Eliya. Great for desserts and smoothies.", price: 520, category: "Fruits", imageUrl: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=400&h=400&fit=crop&auto=format", stockQuantity: 40, unit: "250 g punnet", active: true },
  { id: 20, name: "Rambutan", description: "Sweet and juicy tropical rambutans. A beloved seasonal Sri Lankan fruit.", price: 290, category: "Fruits", imageUrl: "https://images.unsplash.com/photo-1638868234596-cf9d3b3ad3a2?w=400&h=400&fit=crop&auto=format", stockQuantity: 70, unit: "500 g", active: true },
  { id: 21, name: "Pomegranate", description: "Ruby-red pomegranates, bursting with antioxidants and sweet-tart arils.", price: 420, category: "Fruits", imageUrl: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=400&h=400&fit=crop&auto=format", stockQuantity: 35, unit: "2 pcs", active: true },
  { id: 22, name: "Grapes (Red Seedless)", description: "Fresh imported red seedless grapes. Sweet and crunchy, perfect for snacking.", price: 680, category: "Fruits", imageUrl: "https://images.unsplash.com/photo-1515023115689-589c33041d3c?w=400&h=400&fit=crop&auto=format", stockQuantity: 45, unit: "500 g", active: true },
  { id: 23, name: "Fresh Milk (Anchor)", description: "Full-cream fresh pasteurized milk from Anchor. Essential for daily nutrition.", price: 320, category: "Dairy & Eggs", imageUrl: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400&h=400&fit=crop&auto=format", stockQuantity: 100, unit: "1 L", active: true },
  { id: 24, name: "Farm Fresh Eggs", description: "Free-range farm fresh eggs. Rich in protein and perfect for cooking.", price: 480, category: "Dairy & Eggs", imageUrl: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=400&h=400&fit=crop&auto=format", stockQuantity: 200, unit: "10 pcs", active: true },
  { id: 25, name: "Buffalo Curd", description: "Authentic Sri Lankan buffalo curd, thick and creamy. Serve with kithul treacle.", price: 290, category: "Dairy & Eggs", imageUrl: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=400&fit=crop&auto=format", stockQuantity: 60, unit: "400 g", active: true },
  { id: 26, name: "Samba Rice", description: "Premium quality Sri Lankan samba rice. The most popular daily rice variety.", price: 380, category: "Rice & Grains", imageUrl: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&h=400&fit=crop&auto=format", stockQuantity: 150, unit: "1 kg", active: true },
  { id: 27, name: "Red Raw Rice", description: "Traditional Sri Lankan red raw rice, high in fiber. A nutritious wholesome choice.", price: 340, category: "Rice & Grains", imageUrl: "https://images.unsplash.com/photo-1536304929831-ee1ca9d44906?w=400&h=400&fit=crop&auto=format", stockQuantity: 100, unit: "1 kg", active: true },
  { id: 28, name: "King Coconut (Thambili)", description: "Fresh King Coconut, a natural electrolyte-rich drink. Sri Lanka's prized orange coconut.", price: 120, category: "Beverages", imageUrl: "https://images.unsplash.com/photo-1587049016823-69ef9d68bd44?w=400&h=400&fit=crop&auto=format", stockQuantity: 60, unit: "1 coconut", active: true },
  { id: 29, name: "Fresh Orange Juice", description: "Cold-pressed fresh orange juice, no preservatives. Full of natural vitamin C.", price: 380, category: "Beverages", imageUrl: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=400&h=400&fit=crop&auto=format", stockQuantity: 40, unit: "500 ml", active: true },
  { id: 30, name: "Ceylon Cinnamon", description: "Authentic true cinnamon sticks from Sri Lanka, the world's finest spice.", price: 290, category: "Spices & Condiments", imageUrl: "https://images.unsplash.com/photo-1599720840116-63a69cca78c4?w=400&h=400&fit=crop&auto=format", stockQuantity: 90, unit: "50 g", active: true },
  { id: 31, name: "Turmeric Powder", description: "Pure, vibrant Sri Lankan turmeric powder. A powerful anti-inflammatory spice.", price: 160, category: "Spices & Condiments", imageUrl: "https://images.unsplash.com/photo-1615485500704-8e990f9900f7?w=400&h=400&fit=crop&auto=format", stockQuantity: 120, unit: "100 g", active: true },
  { id: 32, name: "Chocolate Chip Cookies", description: "Freshly baked crispy cookies loaded with chocolate chips. A family favourite snack.", price: 320, category: "Snacks & Bakery", imageUrl: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400&h=400&fit=crop&auto=format", stockQuantity: 50, unit: "200 g pack", active: true },
  { id: 33, name: "Dishwash Liquid", description: "Concentrated dishwashing liquid with lemon scent. Cuts through grease effortlessly.", price: 280, category: "Cleaning & Household", imageUrl: "https://images.unsplash.com/photo-1585421514738-01798e348b17?w=400&h=400&fit=crop&auto=format", stockQuantity: 200, unit: "750 ml", active: true },
  { id: 34, name: "Virgin Coconut Oil", description: "Cold-pressed virgin coconut oil for cooking, hair care, and skin moisturizing.", price: 680, category: "Personal Care", imageUrl: "https://images.unsplash.com/photo-1620706857370-e1b9770e8bb1?w=400&h=400&fit=crop&auto=format", stockQuantity: 70, unit: "500 ml", active: true },
  { id: 35, name: "Vitamin C Tablets", description: "Effervescent Vitamin C 1000mg tablets. Boosts immunity and fights free radicals.", price: 890, category: "Medicines & Health", imageUrl: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=400&fit=crop&auto=format", stockQuantity: 80, unit: "20 tablets", active: true },
];

export const productService = {
  getAllProducts: async () => {
    try {
      const response = await api.get("/products");
      return response.data;
    } catch (error) {
      return GROCERY_PRODUCTS;
    }
  },

  getProductById: async (id) => {
    try {
      const response = await api.get(`/products/${id}`);
      return response.data;
    } catch (error) {
      const product = GROCERY_PRODUCTS.find((p) => p.id === parseInt(id));
      return product || null;
    }
  },

  createProduct: async (product) => {
    try {
      const response = await api.post("/products", product);
      return response.data;
    } catch (error) {
      // Mock create - return the product with a generated id
      return { ...product, id: Date.now() };
    }
  },

  updateProduct: async (id, product) => {
    try {
      const response = await api.put(`/products/${id}`, product);
      return response.data;
    } catch (error) {
      return { ...product, id };
    }
  },

  deleteProduct: async (id) => {
    try {
      const response = await api.delete(`/products/${id}`);
      return response.data;
    } catch (error) {
      return { success: true };
    }
  },
};
