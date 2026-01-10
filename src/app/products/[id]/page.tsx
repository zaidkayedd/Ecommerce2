'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Image from 'next/image'
import { Heart, Star, ArrowLeft, Share2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { toast } from '@/hooks/use-toast'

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

export default function ProductDetailPage() {
  const params = useParams()
  const router = useRouter()
  const [products, setProducts] = useState<Product[]>(defaultProducts)
  const [product, setProduct] = useState<Product | null>(null)
  const [isFavorite, setIsFavorite] = useState(false)
  const [selectedImage, setSelectedImage] = useState(0)

  // Load products from localStorage on mount
  useEffect(() => {
    const storedProducts = localStorage.getItem('products')
    if (storedProducts) {
      setProducts(JSON.parse(storedProducts))
    }
  }, [])

  useEffect(() => {
    const foundProduct = products.find(p => p.id === params.id)
    if (foundProduct) {
      setProduct(foundProduct)

      // Check if product is in favorites
      const favorites = JSON.parse(localStorage.getItem('favorites') || '[]')
      setIsFavorite(favorites.includes(foundProduct.id))
    }
  }, [params.id, products])

  const toggleFavorite = () => {
    if (!product) return

    // Check if user is logged in
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true'
    if (!isLoggedIn) {
      toast({
        title: 'Login Required',
        description: 'Please login to save products to your favorites.',
        variant: 'destructive',
      })
      return
    }

    const favorites = JSON.parse(localStorage.getItem('favorites') || '[]')
    const newFavorites = isFavorite
      ? favorites.filter((favId: string) => favId !== product.id)
      : [...favorites, product.id]

    localStorage.setItem('favorites', JSON.stringify(newFavorites))
    setIsFavorite(!isFavorite)

    toast({
      title: isFavorite ? 'Removed from favorites' : 'Added to favorites',
      description: product.name,
    })
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: product?.name,
          text: product?.description,
          url: window.location.href,
        })
      } catch (err) {
        console.error('Share failed:', err)
      }
    } else {
      toast({
        title: 'Link copied!',
        description: 'Product link has been copied to clipboard.',
      })
    }
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">Product not found</h2>
          <Button onClick={() => router.push('/products')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Products
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <Button
          variant="ghost"
          onClick={() => router.back()}
          className="mb-6 pl-0 hover:bg-transparent hover:text-primary"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="relative aspect-square overflow-hidden rounded-xl bg-muted">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <Badge className="mb-3">{product.category}</Badge>
              <h1 className="text-3xl sm:text-4xl font-bold mb-2">{product.name}</h1>
              <div className="flex items-center gap-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.floor(product.rating)
                          ? 'fill-yellow-400 text-yellow-400'
                          : 'text-yellow-400/30'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">
                  ({product.rating} rating)
                </span>
              </div>
            </div>

            <div className="text-4xl font-bold text-primary">
              ${product.price.toFixed(2)}
            </div>

            <Separator />

            <div>
              <h3 className="font-semibold mb-3">Description</h3>
              <p className="text-muted-foreground leading-relaxed">
                {product.description}
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-3">Features</h3>
              <ul className="space-y-2">
                {product.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-2 text-muted-foreground">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <Separator />

            <div className="flex gap-3">
              <Button
                className="flex-1 h-12 bg-primary hover:bg-primary/90"
                onClick={toggleFavorite}
              >
                <Heart className={`w-5 h-5 mr-2 ${isFavorite ? 'fill-current' : ''}`} />
                {isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={handleShare}
                className="h-12 w-12"
              >
                <Share2 className="w-5 h-5" />
              </Button>
            </div>

            <Card>
              <CardContent className="pt-6">
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Category</span>
                    <span className="font-medium">{product.category}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Availability</span>
                    <span className="text-green-600 font-medium">In Stock</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">SKU</span>
                    <span className="font-medium">LXS-{product.id}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
