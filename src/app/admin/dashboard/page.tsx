'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import {
  LayoutDashboard,
  Package,
  MessageSquare,
  Plus,
  Edit,
  Trash2,
  LogOut,
  Search,
  Filter,
  X,
  Image as ImageIcon,
  Save
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import { ScrollArea } from '@/components/ui/scroll-area'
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

interface ContactMessage {
  id: string
  name: string
  email: string
  subject: string
  message: string
  date: string
}

const categories = ['Accessories', 'Clothing', 'Watches', 'Eyewear']

export default function AdminDashboardPage() {
  const router = useRouter()
  const [products, setProducts] = useState<Product[]>([])
  const [messages, setMessages] = useState<ContactMessage[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [imagePreview, setImagePreview] = useState<string>('')

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    category: '',
    description: '',
    features: '',
    image: ''
  })

  useEffect(() => {
    // Check if user is logged in as admin
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true'
    const userRole = localStorage.getItem('userRole')

    if (!isLoggedIn || userRole !== 'admin') {
      router.push('/login')
      return
    }

    // Load products
    loadProducts()

    // Load contact messages
    loadMessages()
  }, [router])

  const loadProducts = () => {
    const storedProducts = localStorage.getItem('products')
    if (storedProducts) {
      setProducts(JSON.parse(storedProducts))
    } else {
      // Load default products if none exist
      const defaultProducts = [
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
      setProducts(defaultProducts)
      localStorage.setItem('products', JSON.stringify(defaultProducts))
    }
  }

  const loadMessages = () => {
    const storedMessages = localStorage.getItem('contactMessages')
    if (storedMessages) {
      setMessages(JSON.parse(storedMessages))
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn')
    localStorage.removeItem('userRole')
    router.push('/login')
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        const base64String = reader.result as string
        setImagePreview(base64String)
        setFormData(prev => ({ ...prev, image: base64String }))
      }
      reader.readAsDataURL(file)
    }
  }

  const handleAddProduct = () => {
    const newProduct: Product = {
      id: Date.now().toString(),
      name: formData.name,
      price: parseFloat(formData.price),
      image: formData.image,
      category: formData.category,
      rating: 4.5,
      description: formData.description,
      features: formData.features.split(',').map(f => f.trim())
    }

    const updatedProducts = [...products, newProduct]
    setProducts(updatedProducts)
    localStorage.setItem('products', JSON.stringify(updatedProducts))

    toast({
      title: 'Product added successfully',
      description: `${formData.name} has been added to your catalog.`,
    })

    resetForm()
    setIsAddDialogOpen(false)
  }

  const handleEditProduct = () => {
    if (!editingProduct) return

    const updatedProduct: Product = {
      ...editingProduct,
      name: formData.name,
      price: parseFloat(formData.price),
      image: formData.image,
      category: formData.category,
      description: formData.description,
      features: formData.features.split(',').map(f => f.trim())
    }

    const updatedProducts = products.map(p =>
      p.id === editingProduct.id ? updatedProduct : p
    )
    setProducts(updatedProducts)
    localStorage.setItem('products', JSON.stringify(updatedProducts))

    toast({
      title: 'Product updated successfully',
      description: `${formData.name} has been updated.`,
    })

    resetForm()
    setEditingProduct(null)
    setIsEditDialogOpen(false)
  }

  const handleDeleteProduct = (productId: string) => {
    const updatedProducts = products.filter(p => p.id !== productId)
    setProducts(updatedProducts)
    localStorage.setItem('products', JSON.stringify(updatedProducts))

    toast({
      title: 'Product deleted',
      description: 'The product has been removed from your catalog.',
    })
  }

  const openEditDialog = (product: Product) => {
    setEditingProduct(product)
    setFormData({
      name: product.name,
      price: product.price.toString(),
      category: product.category,
      description: product.description,
      features: product.features.join(','),
      image: product.image
    })
    setImagePreview(product.image)
    setIsEditDialogOpen(true)
  }

  const resetForm = () => {
    setFormData({
      name: '',
      price: '',
      category: '',
      description: '',
      features: '',
      image: ''
    })
    setImagePreview('')
  }

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Header */}
      <header className="bg-background border-b sticky top-0 z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <LayoutDashboard className="w-6 h-6 text-primary" />
              <h1 className="text-xl font-bold">Admin Dashboard</h1>
            </div>
            <Button variant="ghost" onClick={handleLogout}>
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs defaultValue="products" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 lg:w-[400px]">
            <TabsTrigger value="products">
              <Package className="w-4 h-4 mr-2" />
              Products
            </TabsTrigger>
            <TabsTrigger value="messages">
              <MessageSquare className="w-4 h-4 mr-2" />
              Messages ({messages.length})
            </TabsTrigger>
          </TabsList>

          {/* Products Tab */}
          <TabsContent value="products" className="space-y-6">
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
              <div className="flex gap-3 flex-1 w-full sm:w-auto">
                <div className="relative flex-1 sm:flex-none">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 w-full sm:w-64"
                  />
                </div>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="w-full sm:w-40">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    {categories.map(cat => (
                      <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="w-full sm:w-auto bg-primary hover:bg-primary/90">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Product
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>Add New Product</DialogTitle>
                    <DialogDescription>
                      Fill in the details to add a new product to your catalog.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="space-y-2">
                      <Label htmlFor="add-name">Product Name *</Label>
                      <Input
                        id="add-name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Enter product name"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="add-price">Price ($) *</Label>
                        <Input
                          id="add-price"
                          type="number"
                          step="0.01"
                          value={formData.price}
                          onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                          placeholder="0.00"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="add-category">Category *</Label>
                        <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select category" />
                          </SelectTrigger>
                          <SelectContent>
                            {categories.map(cat => (
                              <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="add-description">Description *</Label>
                      <Textarea
                        id="add-description"
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        placeholder="Enter product description"
                        rows={3}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="add-features">Features (comma-separated)</Label>
                      <Textarea
                        id="add-features"
                        value={formData.features}
                        onChange={(e) => setFormData({ ...formData, features: e.target.value })}
                        placeholder="Feature 1, Feature 2, Feature 3"
                        rows={2}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="add-image">Product Image *</Label>
                      <div className="flex items-start gap-4">
                        <div className="flex-1">
                          <Input
                            id="add-image"
                            type="file"
                            accept="image/*"
                            onChange={handleImageUpload}
                            className="cursor-pointer"
                          />
                        </div>
                        {imagePreview && (
                          <div className="w-24 h-24 rounded-lg overflow-hidden border bg-muted">
                            <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  <DialogFooter>
                    <Button variant="outline" onClick={() => { resetForm(); setIsAddDialogOpen(false); }}>
                      Cancel
                    </Button>
                    <Button onClick={handleAddProduct} className="bg-primary hover:bg-primary/90">
                      <Save className="w-4 h-4 mr-2" />
                      Add Product
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <Card key={product.id} className="overflow-hidden">
                  <div className="aspect-square relative">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-2 right-2 flex gap-2">
                      <Button
                        size="icon"
                        variant="secondary"
                        className="h-8 w-8"
                        onClick={() => openEditDialog(product)}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button
                            size="icon"
                            variant="destructive"
                            className="h-8 w-8"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                            <AlertDialogDescription>
                              This action cannot be undone. This will permanently delete the product "{product.name}".
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction onClick={() => handleDeleteProduct(product.id)}>
                              Delete
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-semibold mb-1 line-clamp-1">{product.name}</h3>
                    <p className="text-sm text-muted-foreground mb-2">{product.category}</p>
                    <p className="text-lg font-bold text-primary">${product.price.toFixed(2)}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="text-center py-16">
                <Package className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-xl font-semibold mb-2">No products found</h3>
                <p className="text-muted-foreground">
                  Try adjusting your search or add a new product.
                </p>
              </div>
            )}
          </TabsContent>

          {/* Messages Tab */}
          <TabsContent value="messages" className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">Contact Messages</h2>
                <p className="text-muted-foreground">
                  You have {messages.length} message{messages.length !== 1 ? 's' : ''}
                </p>
              </div>
            </div>

            <ScrollArea className="h-[600px]">
              <div className="space-y-4">
                {messages.length > 0 ? (
                  messages.map((message) => (
                    <Card key={message.id}>
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div>
                            <CardTitle className="text-lg">{message.subject}</CardTitle>
                            <p className="text-sm text-muted-foreground mt-1">
                              From: {message.name} ({message.email})
                            </p>
                          </div>
                          <span className="text-xs text-muted-foreground">
                            {new Date(message.date).toLocaleDateString()}
                          </span>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm whitespace-pre-wrap">{message.message}</p>
                      </CardContent>
                    </Card>
                  ))
                ) : (
                  <div className="text-center py-16">
                    <MessageSquare className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                    <h3 className="text-xl font-semibold mb-2">No messages yet</h3>
                    <p className="text-muted-foreground">
                      Messages from the contact form will appear here.
                    </p>
                  </div>
                )}
              </div>
            </ScrollArea>
          </TabsContent>
        </Tabs>
      </div>

      {/* Edit Product Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Product</DialogTitle>
            <DialogDescription>
              Update the product information below.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="edit-name">Product Name *</Label>
              <Input
                id="edit-name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter product name"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-price">Price ($) *</Label>
                <Input
                  id="edit-price"
                  type="number"
                  step="0.01"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  placeholder="0.00"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-category">Category *</Label>
                <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map(cat => (
                      <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-description">Description *</Label>
              <Textarea
                id="edit-description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Enter product description"
                rows={3}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-features">Features (comma-separated)</Label>
              <Textarea
                id="edit-features"
                value={formData.features}
                onChange={(e) => setFormData({ ...formData, features: e.target.value })}
                placeholder="Feature 1, Feature 2, Feature 3"
                rows={2}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-image">Product Image *</Label>
              <div className="flex items-start gap-4">
                <div className="flex-1">
                  <Input
                    id="edit-image"
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="cursor-pointer"
                  />
                </div>
                {imagePreview && (
                  <div className="w-24 h-24 rounded-lg overflow-hidden border bg-muted">
                    <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                  </div>
                )}
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => { resetForm(); setEditingProduct(null); setIsEditDialogOpen(false); }}>
              Cancel
            </Button>
            <Button onClick={handleEditProduct} className="bg-primary hover:bg-primary/90">
              <Save className="w-4 h-4 mr-2" />
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
