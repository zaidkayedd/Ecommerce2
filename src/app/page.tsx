'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { ArrowRight, Star, ShoppingBag } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ProductCard } from '@/components/product-card'

const defaultFeaturedProducts = [
  {
    id: '1',
    name: 'Luxury Leather Handbag',
    price: 299.99,
    image: 'https://img.freepik.com/free-photo/antique-hand-bag-layout-with-place-text-jewellery-background-mockup-banner-fashion-accessories_460848-12976.jpg?semt=ais_hybrid&w=740&q=80',
    category: 'Accessories',
    rating: 4.8,
   
  },
  {
    id: '2',
    name: 'Premium Silk Scarf',
    price: 89.99,
    image: 'https://m.media-amazon.com/images/I/81uhlf-AWkL._AC_SL1500_.jpg',
    category: 'Accessories',
    rating: 4.6,
 
  },
  {
    id: '3',
    name: 'Designer Sunglasses',
    price: 159.99,
    image: 'https://media.istockphoto.com/id/897713356/photo/shades.jpg?s=612x612&w=0&k=20&c=n10yb1l7JGs5k5KTmyKEvnmrQ9TiuQxFiIRM2yul0Gw=',
    category: 'Eyewear',
    rating: 4.7,
 
  },
  {
    id: '4',
    name: 'Gold Plated Watch',
    price: 449.99,
    image: 'https://cdn.shopify.com/s/files/1/1429/8644/files/amorous_casablanca_gold_bracelet.png?v=1767096158',
    category: 'Watches',
    rating: 4.9,
 
  },
  {
    id: '5',
    name: 'Cashmere Sweater',
    price: 179.99,
    image: 'https://turnbullandasser.co.uk/cdn/shop/files/ZZKC4250_205000_2050_F_1000x.jpg?v=1697829346',
    category: 'Clothing',
    rating: 4.5,

  },
  {
    id: '6',
    name: 'Leather Belt',
    price: 79.99,
    image: 'https://img.freepik.com/premium-photo/leather-belt-isolated-white-background_29402-1021.jpg',
    category: 'Accessories',
    rating: 4.4,
 
  },
  {
    id: '7',
    name: 'Designer Wallet',
    price: 129.99,
    image: 'https://img.freepik.com/free-photo/accessory-fashion-shopping-woman-purse_1203-6480.jpg?semt=ais_hybrid&w=740&q=80',
    category: 'Accessories',
    rating: 4.6,

  },
  {
    id: '8',
    name: 'Silk Tie Collection',
    price: 59.99,
    image: 'https://brucefield.com/img/p/5/2/0/3/0/52030.jpg',
    category: 'Clothing',
    rating: 4.3,

  }
]

const categories = [
  { name: 'Accessories', image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400&h=400&fit=crop', count: 24 },
  { name: 'Clothing', image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&h=400&fit=crop', count: 36 },
  { name: 'Watches', image: 'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=400&h=400&fit=crop', count: 18 },
  { name: 'Eyewear', image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400&h=400&fit=crop', count: 15 },
]

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState(defaultFeaturedProducts.slice(0, 8))

  // Load products from localStorage on mount
  useEffect(() => {
    const storedProducts = localStorage.getItem('products')
    if (storedProducts) {
      const parsedProducts = JSON.parse(storedProducts)
      // Show first 8 products from localStorage
      setFeaturedProducts(parsedProducts.slice(0, 8))
    }
  }, [])

  // Listen for storage changes (when admin adds products)
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'products') {
        const newProducts = e.newValue ? JSON.parse(e.newValue) : defaultFeaturedProducts
        setFeaturedProducts(newProducts.slice(0, 8))
      }
    }
    window.addEventListener('storage', handleStorageChange)
    return () => window.removeEventListener('storage', handleStorageChange)
  }, [])
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10">
        <div className="absolute inset-0 bg-grid-pattern opacity-5" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Discover Premium Luxury
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Elevate your style with our curated collection of premium products. Quality craftsmanship meets timeless elegance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
              <Link href="/products">
                <Button size="lg" className="w-full sm:w-auto text-lg px-8 bg-primary hover:bg-primary/90">
                  <ShoppingBag className="mr-2 w-5 h-5" />
                  Shop Now
                </Button>
              </Link>
              <Link href="/products">
                <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg px-8">
                  Explore Collection
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </div>
            <div className="flex items-center justify-center gap-8 pt-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">500+</div>
                <div className="text-sm text-muted-foreground">Products</div>
              </div>
              <div className="h-12 w-px bg-border" />
              <div className="text-center">
                <div className="flex items-center justify-center gap-1">
                  <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  <div className="text-3xl font-bold text-primary">4.8</div>
                </div>
                <div className="text-sm text-muted-foreground">Rating</div>
              </div>
              <div className="h-12 w-px bg-border" />
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">10K+</div>
                <div className="text-sm text-muted-foreground">Customers</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Shop by Category</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Browse our carefully curated categories to find exactly what you're looking for
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categories.map((category) => (
              <Link
                key={category.name}
                href={`/products?category=${category.name.toLowerCase()}`}
                className="group relative overflow-hidden rounded-xl aspect-square"
              >
                <img
                  src={category.image}
                  alt={category.name}
                  className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-xl font-bold text-white mb-1">{category.name}</h3>
                  <p className="text-sm text-white/80">{category.count} products</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-12">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold mb-2">Featured Products</h2>
              <p className="text-muted-foreground">
                Handpicked favorites from our premium collection
              </p>
            </div>
            <Link href="/products">
              <Button variant="outline" size="lg">
                View All Products
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center space-y-4">
              <div className="flex items-center justify-center w-16 h-16 mx-auto rounded-full bg-primary/10">
                <ShoppingBag className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold">Premium Quality</h3>
              <p className="text-muted-foreground">
                Carefully selected products from the finest designers and craftsmen
              </p>
            </div>
            <div className="text-center space-y-4">
              <div className="flex items-center justify-center w-16 h-16 mx-auto rounded-full bg-primary/10">
                <Star className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold">Expert Curated</h3>
              <p className="text-muted-foreground">
                Our team of experts selects only the best products for you
              </p>
            </div>
            <div className="text-center space-y-4">
              <div className="flex items-center justify-center w-16 h-16 mx-auto rounded-full bg-primary/10">
                <ArrowRight className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold">Fast Delivery</h3>
              <p className="text-muted-foreground">
                Quick and reliable shipping to your doorstep
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
