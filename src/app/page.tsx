'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Star, Truck, Shield, Headphones } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';

const HomePage: React.FC = () => {
  // Get featured products (highest rated)
  const featuredProducts = products
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 4);

  // Get products by category for showcase
  const categories = Array.from(new Set(products.map(p => p.category)));

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-primary to-primary/80 text-white">
        <div className="container mx-auto px-4 py-24">
          <div className="max-w-3xl">
            <h1 className="text-5xl font-bold mb-6">
              Discover Amazing Products at Great Prices
            </h1>
            <p className="text-xl mb-8 text-white/90">
              Shop our curated collection of premium products across electronics, fashion, and lifestyle categories. Quality guaranteed.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/products">
                <Button size="lg" variant="secondary" className="flex items-center">
                  Shop Now
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card>
              <CardContent className="flex flex-col items-center text-center p-6">
                <Truck className="h-12 w-12 text-primary mb-4" />
                <h3 className="text-lg font-semibold mb-2">Free Shipping</h3>
                <p className="text-muted-foreground">
                  Free shipping on orders over $100. Fast and reliable delivery worldwide.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="flex flex-col items-center text-center p-6">
                <Shield className="h-12 w-12 text-primary mb-4" />
                <h3 className="text-lg font-semibold mb-2">Secure Payments</h3>
                <p className="text-muted-foreground">
                  Your payment information is secure with our SSL encryption and trusted payment providers.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="flex flex-col items-center text-center p-6">
                <Headphones className="h-12 w-12 text-primary mb-4" />
                <h3 className="text-lg font-semibold mb-2">24/7 Support</h3>
                <p className="text-muted-foreground">
                  Our customer support team is available around the clock to help you.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Featured Products</h2>
            <p className="text-lg text-muted-foreground">
              Discover our most popular and highest-rated products
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center">
            <Link href="/products">
              <Button size="lg" variant="outline">
                View All Products
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Shop by Category</h2>
            <p className="text-lg text-muted-foreground">
              Explore our diverse range of product categories
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map(category => {
              const categoryProducts = products.filter(p => p.category === category);
              const categoryProduct = categoryProducts[0]; // Get first product for image
              
              return (
                <Link key={category} href={`/products?category=${encodeURIComponent(category)}`}>
                  <Card className="group cursor-pointer overflow-hidden transition-all duration-300 hover:shadow-lg">
                    <CardContent className="p-0">
                      <div className="aspect-square relative overflow-hidden bg-gradient-to-br from-primary/10 to-primary/30">
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="text-center">
                            <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-2">
                              <Star className="h-6 w-6 text-white" />
                            </div>
                            <h3 className="font-semibold text-sm group-hover:text-primary transition-colors">
                              {category}
                            </h3>
                            <p className="text-xs text-muted-foreground mt-1">
                              {categoryProducts.length} products
                            </p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 bg-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
          <p className="text-lg mb-8 text-white/90">
            Subscribe to our newsletter and get exclusive deals and updates on new products
          </p>
          <div className="max-w-md mx-auto flex gap-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-2 rounded-md text-gray-900"
            />
            <Button variant="secondary">
              Subscribe
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;