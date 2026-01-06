'use client'

import { useState, useEffect } from 'react'
import { Heart, ShoppingBag } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ProductCard } from '@/components/product-card'

interface Product {
  id: string
  name: string
  price: number
  image: string
  category: string
  rating: number
  description: string
  features: string[]
}

const defaultProducts: Product[] = [
  {
    id: '1',
    name: 'Luxury Leather Handbag',
    price: 299.99,
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500&h=500&fit=crop',
    category: 'Accessories',
    rating: 4.8,
    description: 'Elevate your style with this exquisite luxury leather handbag.',
    features: ['Premium Italian leather', 'Gold-plated hardware']
  },
  {
    id: '2',
    name: 'Premium Silk Scarf',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=500&h=500&fit=crop',
    category: 'Accessories',
    rating: 4.6,
    description: 'Add a touch of elegance with our premium silk scarf.',
    features: ['100% Mulberry silk', 'Hand-finished edges']
  },
  {
    id: '3',
    name: 'Designer Sunglasses',
    price: 159.99,
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&h=500&fit=crop',
    category: 'Eyewear',
    rating: 4.7,
    description: 'Make a statement with these designer sunglasses.',
    features: ['Polarized UV400 lenses', 'Acetate frame']
  },
  {
    id: '4',
    name: 'Gold Plated Watch',
    price: 449.99,
    image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=500&h=500&fit=crop',
    category: 'Watches',
    rating: 4.9,
    description: 'Experience timeless elegance with this gold-plated luxury watch.',
    features: ['Precision quartz movement', 'Gold-plated stainless steel']
  },
  {
    id: '5',
    name: 'Cashmere Sweater',
    price: 179.99,
    image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=500&h=500&fit=crop',
    category: 'Clothing',
    rating: 4.5,
    description: 'Indulge in unparalleled comfort with our luxurious cashmere sweater.',
    features: ['100% premium cashmere', 'Exceptionally soft']
  },
  {
    id: '6',
    name: 'Leather Belt',
    price: 79.99,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=500&fit=crop',
    category: 'Accessories',
    rating: 4.4,
    description: 'Complete your look with this premium leather belt.',
    features: ['Full-grain leather', 'Brushed metal buckle']
  },
  {
    id: '7',
    name: 'Designer Wallet',
    price: 129.99,
    image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=500&h=500&fit=crop',
    category: 'Accessories',
    rating: 4.6,
    description: 'Organize your essentials in style with this designer wallet.',
    features: ['Premium leather', 'RFID blocking']
  },
  {
    id: '8',
    name: 'Silk Tie Collection',
    price: 59.99,
    image: 'https://images.unsplash.com/photo-1589756823695-278bc923f962?w=500&h=500&fit=crop',
    category: 'Clothing',
    rating: 4.3,
    description: 'Elevate your formal attire with our silk tie collection.',
    features: ['100% silk', 'Classic patterns']
  },
  {
    id: '9',
    name: 'Linen Summer Dress',
    price: 199.99,
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500&h=500&fit=crop',
    category: 'Clothing',
    rating: 4.7,
    description: 'Stay cool and stylish in this beautiful linen summer dress.',
    features: ['100% linen', 'Breathable fabric']
  },
  {
    id: '10',
    name: 'Silver Cufflinks',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=500&h=500&fit=crop',
    category: 'Accessories',
    rating: 4.5,
    description: 'Add a touch of sophistication with these silver cufflinks.',
    features: ['Sterling silver', 'Polished finish']
  },
  {
    id: '11',
    name: 'Sports Watch',
    price: 299.99,
    image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=500&h=500&fit=crop',
    category: 'Watches',
    rating: 4.6,
    description: 'Perfect for active lifestyles, this sports watch combines style with functionality.',
    features: ['Water-resistant', 'Chronograph function']
  },
  {
    id: '12',
    name: 'Vintage Sunglasses',
    price: 199.99,
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500&h=500&fit=crop',
    category: 'Eyewear',
    rating: 4.8,
    description: 'Channel retro vibes with these vintage-inspired sunglasses.',
    features: ['UV protection', 'Classic design']
  }
]

export default function FavoritesPage() {
  const [products, setProducts] = useState<Product[]>(defaultProducts)
  const [favorites, setFavorites] = useState<Product[]>([])

  // Load products from localStorage on mount
  useEffect(() => {
    const storedProducts = localStorage.getItem('products')
    if (storedProducts) {
      setProducts(JSON.parse(storedProducts))
    }
  }, [])

  useEffect(() => {
    // Load favorites from localStorage
    const favoriteIds = JSON.parse(localStorage.getItem('favorites') || '[]')
    const favoriteProducts = products.filter(product =>
      favoriteIds.includes(product.id)
    )
    setFavorites(favoriteProducts)
  }, [products])

  // Listen for storage changes to update favorites and products in real-time
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'favorites') {
        const favoriteIds = JSON.parse(e.newValue || '[]')
        const favoriteProducts = products.filter(product =>
          favoriteIds.includes(product.id)
        )
        setFavorites(favoriteProducts)
      } else if (e.key === 'products') {
        const newProducts = e.newValue ? JSON.parse(e.newValue) : defaultProducts
        setProducts(newProducts)
      }
    }

    window.addEventListener('storage', handleStorageChange)
    return () => window.removeEventListener('storage', handleStorageChange)
  }, [products])

  if (favorites.length === 0) {
    return (
      <div className="min-h-screen py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <div className="flex items-center justify-center w-24 h-24 mx-auto mb-6 rounded-full bg-primary/10">
              <Heart className="w-12 h-12 text-primary" />
            </div>
            <h1 className="text-4xl font-bold mb-4">No favorites yet</h1>
            <p className="text-muted-foreground mb-8">
              Start exploring our collection and save your favorite items by clicking the heart icon on any product.
            </p>
            <Button size="lg" className="bg-primary hover:bg-primary/90" asChild>
              <a href="/products">
                <ShoppingBag className="mr-2 w-5 h-5" />
                Explore Products
              </a>
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <Heart className="w-8 h-8 text-primary fill-current" />
            <h1 className="text-4xl font-bold">My Favorites</h1>
          </div>
          <p className="text-muted-foreground">
            You have {favorites.length} favorite{favorites.length !== 1 ? 's' : ''} saved
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {favorites.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </div>
    </div>
  )
}
