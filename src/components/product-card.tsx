'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Heart, Star, Lock } from 'lucide-react'
import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useState, useEffect } from 'react'
import { toast } from '@/hooks/use-toast'

interface ProductCardProps {
  id: string
  name: string
  price: number
  image: string
  category: string
  rating?: number
}

export function ProductCard({ id, name, price, image, category, rating = 4.5 }: ProductCardProps) {
  const [isFavorite, setIsFavorite] = useState(false)

  useEffect(() => {
    const favorites = JSON.parse(localStorage.getItem('favorites') || '[]')
    setIsFavorite(favorites.includes(id))
  }, [id])

  const toggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault()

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
      ? favorites.filter((favId: string) => favId !== id)
      : [...favorites, id]

    localStorage.setItem('favorites', JSON.stringify(newFavorites))
    setIsFavorite(!isFavorite)
  }

  return (
    <Link href={`/products/${id}`}>
      <Card className="group overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
        <div className="relative aspect-square overflow-hidden bg-muted">
          <Image
            src={image}
            alt={name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <Button
            variant="ghost"
            size="icon"
            className={`absolute top-2 right-2 rounded-full bg-background/80 backdrop-blur-sm hover:bg-background transition-colors ${
              isFavorite ? 'text-destructive' : 'text-muted-foreground'
            }`}
            onClick={toggleFavorite}
          >
            <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
          </Button>
          <div className="absolute bottom-2 left-2">
            <span className="px-2 py-1 text-xs font-medium bg-primary text-primary-foreground rounded-md">
              {category}
            </span>
          </div>
        </div>
        <CardContent className="p-4">
          <h3 className="font-semibold text-lg mb-1 line-clamp-2 group-hover:text-primary transition-colors">
            {name}
          </h3>
          <div className="flex items-center gap-1 mb-2">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-3 h-3 ${
                    i < Math.floor(rating)
                      ? 'fill-yellow-400 text-yellow-400'
                      : 'text-yellow-400/30'
                  }`}
                />
              ))}
            </div>
            <span className="text-xs text-muted-foreground">({rating})</span>
          </div>
          <p className="text-2xl font-bold text-primary">
            ${price.toFixed(2)}
          </p>
        </CardContent>
        <CardFooter className="p-4 pt-0">
          <Button className="w-full bg-primary hover:bg-primary/90">
            View Details
          </Button>
        </CardFooter>
      </Card>
    </Link>
  )
}
