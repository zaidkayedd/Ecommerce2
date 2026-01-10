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
    image: 'https://img.freepik.com/free-photo/antique-hand-bag-layout-with-place-text-jewellery-background-mockup-banner-fashion-accessories_460848-12976.jpg?semt=ais_hybrid&w=740&q=80',
    category: 'Accessories',
    rating: 4.8,
    description: 'Elevate your style with this exquisite luxury leather handbag. Crafted from premium Italian leather, this handbag features a timeless design that complements any outfit. The spacious interior includes multiple compartments to keep your essentials organized, while the elegant gold-plated hardware adds a touch of sophistication.',
    features: [
      'Premium Italian leather',
      'Gold-plated hardware',
      'Multiple interior compartments',
      'Adjustable shoulder strap',
      'Magnetic closure',
      'Dust bag included'
    ]
  },
  {
    id: '2',
    name: 'Premium Silk Scarf',
    price: 89.99,
    image: 'https://m.media-amazon.com/images/I/81uhlf-AWkL._AC_SL1500_.jpg',
    category: 'Accessories',
    rating: 4.6,
    description: 'Add a touch of elegance to any ensemble with our premium silk scarf. Handcrafted from the finest mulberry silk, this lightweight accessory features a stunning artistic pattern that catches the eye. Perfect for any season, this scarf can be styled in countless ways.',
    features: [
      '100% Mulberry silk',
      'Hand-finished edges',
      'Vibrant artistic pattern',
      'Lightweight and breathable',
      'Multiple styling options',
      'Hand washable'
    ]
  },
  {
    id: '3',
    name: 'Designer Sunglasses',
    price: 159.99,
    image: 'https://media.istockphoto.com/id/897713356/photo/shades.jpg?s=612x612&w=0&k=20&c=n10yb1l7JGs5k5KTmyKEvnmrQ9TiuQxFiIRM2yul0Gw=',
    category: 'Eyewear',
    rating: 4.7,
    description: 'Make a statement with these designer sunglasses. Featuring a modern oversized frame and polarized lenses, these sunglasses offer both style and protection. The high-quality acetate frame ensures durability while providing a comfortable fit.',
    features: [
      'Polarized UV400 lenses',
      'Acetate frame',
      'Oversized design',
      'Scratch-resistant coating',
      'Protective case included',
      'Available in multiple colors'
    ]
  },
  {
    id: '4',
    name: 'Gold Plated Watch',
    price: 449.99,
    image: 'https://cdn.shopify.com/s/files/1/1429/8644/files/amorous_casablanca_gold_bracelet.png?v=1767096158',
    category: 'Watches',
    rating: 4.9,
    description: 'Experience timeless elegance with this gold-plated luxury watch. Featuring a precision quartz movement and a stunning mother-of-pearl dial, this timepiece exudes sophistication. The water-resistant design ensures durability for everyday wear.',
    features: [
      'Precision quartz movement',
      'Gold-plated stainless steel',
      'Mother-of-pearl dial',
      'Sapphire crystal glass',
      'Water-resistant to 50m',
      'Genuine leather strap'
    ]
  },
  {
    id: '5',
    name: 'Cashmere Sweater',
    price: 179.99,
    image: 'https://turnbullandasser.co.uk/cdn/shop/files/ZZKC4250_205000_2050_F_1000x.jpg?v=1697829346',
    category: 'Clothing',
    rating: 4.5,
    description: 'Indulge in unparalleled comfort with our luxurious cashmere sweater. Made from 100% premium cashmere, this sweater offers exceptional softness and warmth. The classic design features ribbed cuffs and hem for a polished look.',
    features: [
      '100% premium cashmere',
      'Exceptionally soft',
      'Lightweight warmth',
      'Ribbed cuffs and hem',
      'Classic crew neck',
      'Hand wash or dry clean'
    ]
  },
  {
    id: '6',
    name: 'Leather Belt',
    price: 79.99,
    image: 'https://img.freepik.com/premium-photo/leather-belt-isolated-white-background_29402-1021.jpg',
    category: 'Accessories',
    rating: 4.4,
    description: 'Complete your look with this premium leather belt. Crafted from full-grain leather, this belt combines durability with timeless style. The brushed metal buckle adds a refined touch to any outfit.',
    features: [
      'Full-grain leather',
      'Brushed metal buckle',
      'Durable construction',
      'Classic design',
      'Multiple sizes available',
      'Made in Italy'
    ]
  },
  {
    id: '7',
    name: 'Designer Wallet',
    price: 129.99,
    image: 'https://img.freepik.com/free-photo/accessory-fashion-shopping-woman-purse_1203-6480.jpg?semt=ais_hybrid&w=740&q=80',
    category: 'Accessories',
    rating: 4.6,
    description: 'Organize your essentials in style with this designer wallet. Featuring a slim profile and RFID blocking technology, this wallet offers both functionality and security. The premium leather construction ensures lasting quality.',
    features: [
      'Premium leather',
      'RFID blocking',
      'Slim profile',
      'Multiple card slots',
      'Bill compartment',
      'Coin pocket'
    ]
  },
  {
    id: '8',
    name: 'Silk Tie Collection',
    price: 59.99,
    image: 'https://brucefield.com/img/p/5/2/0/3/0/52030.jpg',
    category: 'Clothing',
    rating: 4.3,
    description: 'Elevate your formal attire with our silk tie collection. Each tie is meticulously crafted from luxurious silk, featuring classic patterns that never go out of style. The perfect accessory for any professional or formal occasion.',
    features: [
      '100% silk',
      'Classic patterns',
      'Perfect length and width',
      'Hand-finished',
      'Multiple designs available',
      'Dry clean only'
    ]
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
