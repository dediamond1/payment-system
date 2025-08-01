export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  stock: number;
  rating: number;
  reviews: number;
}

export const products: Product[] = [
  {
    id: "1",
    name: "Wireless Bluetooth Headphones",
    description: "Premium quality wireless headphones with noise cancellation and 30-hour battery life. Perfect for music lovers and professionals.",
    price: 199.99,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop",
    category: "Electronics",
    stock: 15,
    rating: 4.5,
    reviews: 128
  },
  {
    id: "2",
    name: "Smart Fitness Watch",
    description: "Advanced fitness tracking with heart rate monitoring, GPS, and smartphone notifications. Water-resistant design.",
    price: 299.99,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop",
    category: "Electronics",
    stock: 8,
    rating: 4.3,
    reviews: 89
  },
  {
    id: "3",
    name: "Organic Cotton T-Shirt",
    description: "Comfortable and sustainable organic cotton t-shirt. Available in multiple colors and sizes.",
    price: 29.99,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=500&fit=crop",
    category: "Clothing",
    stock: 25,
    rating: 4.7,
    reviews: 203
  },
  {
    id: "4",
    name: "Premium Coffee Beans",
    description: "Single-origin arabica coffee beans, medium roast. Ethically sourced from Colombian highlands.",
    price: 24.99,
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=500&h=500&fit=crop",
    category: "Food & Beverages",
    stock: 50,
    rating: 4.8,
    reviews: 156
  },
  {
    id: "5",
    name: "Leather Messenger Bag",
    description: "Handcrafted genuine leather messenger bag with multiple compartments. Perfect for work or travel.",
    price: 149.99,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=500&fit=crop",
    category: "Accessories",
    stock: 12,
    rating: 4.6,
    reviews: 74
  },
  {
    id: "6",
    name: "Yoga Mat Pro",
    description: "High-quality non-slip yoga mat with excellent cushioning. Eco-friendly materials and carrying strap included.",
    price: 59.99,
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=500&h=500&fit=crop",
    category: "Sports & Fitness",
    stock: 20,
    rating: 4.4,
    reviews: 91
  },
  {
    id: "7",
    name: "Stainless Steel Water Bottle",
    description: "Insulated stainless steel water bottle that keeps drinks cold for 24 hours or hot for 12 hours.",
    price: 34.99,
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500&h=500&fit=crop",
    category: "Home & Kitchen",
    stock: 30,
    rating: 4.5,
    reviews: 167
  },
  {
    id: "8",
    name: "Wireless Phone Charger",
    description: "Fast wireless charging pad compatible with all Qi-enabled devices. Sleek design with LED indicator.",
    price: 39.99,
    image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=500&h=500&fit=crop",
    category: "Electronics",
    stock: 18,
    rating: 4.2,
    reviews: 112
  }
];