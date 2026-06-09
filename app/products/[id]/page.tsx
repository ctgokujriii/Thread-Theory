'use client'

import { useState, use } from 'react'
import { products } from '@/data/products'
import { Size, CartItem } from '@/lib/types'
import { useCart } from '@/lib/store'
import { ProductGallery } from '@/components/ProductGallery'
import { SizeSelector } from '@/components/SizeSelector'
import { ColorSwatch } from '@/components/ColorSwatch'
import { toast } from 'sonner'
import { v4 as uuidv4 } from 'uuid'

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const product = products.find((p) => p.id === id)
  const { addItem } = useCart()
  const [selectedSize, setSelectedSize] = useState<Size | null>(null)
  const [selectedColor, setSelectedColor] = useState<{ name: string; hex: string } | null>(null)
  const [quantity, setQuantity] = useState(1)

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h1 className="text-2xl font-bold text-foreground">Product not found</h1>
      </div>
    )
  }

  const handleAddToCart = () => {
    if (!selectedSize) {
      toast.error('Please select a size')
      return
    }
    if (!selectedColor) {
      toast.error('Please select a color')
      return
    }

    const cartItem: CartItem = {
      id: uuidv4(),
      productId: product.id,
      productName: product.name,
      productImage: product.images[0],
      price: product.price,
      size: selectedSize,
      color: selectedColor.name,
      colorHex: selectedColor.hex,
      quantity,
    }

    addItem(cartItem)
    toast.success(`${product.name} added to cart!`)
    setSelectedSize(null)
    setSelectedColor(null)
    setQuantity(1)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Gallery */}
        <div>
          <ProductGallery images={product.images} productName={product.name} />
        </div>

        {/* Details */}
        <div className="space-y-8">
          <div>
            <p className="text-sm text-muted-foreground uppercase tracking-wider mb-2">{product.category}</p>
            <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">{product.name}</h1>
            <p className="text-3xl font-bold text-foreground">${product.price}</p>
          </div>

          <p className="text-lg text-muted-foreground leading-relaxed">{product.description}</p>

          {/* Size Selector */}
          <SizeSelector sizes={product.sizes} selected={selectedSize} onSelect={setSelectedSize} />

          {/* Color Swatch */}
          <ColorSwatch
            colors={product.colors}
            selected={selectedColor?.name || null}
            onSelect={(name, hex) => setSelectedColor({ name, hex })}
          />

          {/* Quantity */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-3">Quantity</label>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-4 py-2 border-2 border-border rounded-lg hover:border-primary transition-colors"
              >
                −
              </button>
              <span className="text-lg font-semibold text-foreground min-w-12 text-center">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="px-4 py-2 border-2 border-border rounded-lg hover:border-primary transition-colors"
              >
                +
              </button>
            </div>
          </div>

          {/* Add to Cart Button */}
          <button
            onClick={handleAddToCart}
            disabled={!selectedSize || !selectedColor}
            className={`w-full py-4 rounded-lg font-semibold text-lg transition-all ${
              selectedSize && selectedColor
                ? 'bg-primary text-primary-foreground hover:opacity-90'
                : 'bg-muted text-muted-foreground cursor-not-allowed'
            }`}
          >
            Add to Cart
          </button>

          {/* Product Details */}
          <div className="border-t border-border pt-8 space-y-4">
            <div>
              <h3 className="font-semibold text-foreground mb-2">Shipping & Returns</h3>
              <p className="text-sm text-muted-foreground">Free shipping on orders over $100. Returns accepted within 30 days.</p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-2">Materials</h3>
              <p className="text-sm text-muted-foreground">Premium cotton blend with premium craftsmanship</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
