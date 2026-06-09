'use client'

import { useState } from 'react'
import { useCart } from '@/lib/store'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import Image from 'next/image'

export default function CheckoutPage() {
  const { items, getTotal, clearCart } = useCart()
  const router = useRouter()
  const [isProcessing, setIsProcessing] = useState(false)

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    cardName: '',
    cardNumber: '',
    cardExpiry: '',
    cardCVC: '',
  })

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h1 className="text-3xl font-bold text-foreground mb-4">Your cart is empty</h1>
        <p className="text-muted-foreground mb-8">Add some items before checking out.</p>
        <Link href="/products" className="inline-block bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold">
          Continue Shopping
        </Link>
      </div>
    )
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Validation
    if (!formData.firstName || !formData.lastName || !formData.email) {
      toast.error('Please fill in all required fields')
      return
    }

    if (!formData.address || !formData.city || !formData.zipCode) {
      toast.error('Please fill in your shipping address')
      return
    }

    if (!formData.cardNumber || !formData.cardName || !formData.cardExpiry || !formData.cardCVC) {
      toast.error('Please fill in your payment information')
      return
    }

    setIsProcessing(true)

    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 1500))

    // Success
    clearCart()
    toast.success('Order placed successfully!')
    router.push('/order-confirmation')
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <h1 className="text-4xl font-bold text-foreground mb-12">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Form */}
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Shipping Information */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-foreground">Shipping Information</h2>
              <div className="grid grid-cols-2 gap-4">
                <input
                  type="text"
                  name="firstName"
                  placeholder="First Name"
                  value={formData.firstName}
                  onChange={handleChange}
                  className="col-span-1 px-4 py-3 border-2 border-border rounded-lg focus:outline-none focus:border-primary transition-colors"
                  required
                />
                <input
                  type="text"
                  name="lastName"
                  placeholder="Last Name"
                  value={formData.lastName}
                  onChange={handleChange}
                  className="col-span-1 px-4 py-3 border-2 border-border rounded-lg focus:outline-none focus:border-primary transition-colors"
                  required
                />
              </div>
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 border-2 border-border rounded-lg focus:outline-none focus:border-primary transition-colors"
                required
              />
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-4 py-3 border-2 border-border rounded-lg focus:outline-none focus:border-primary transition-colors"
              />
              <input
                type="text"
                name="address"
                placeholder="Street Address"
                value={formData.address}
                onChange={handleChange}
                className="w-full px-4 py-3 border-2 border-border rounded-lg focus:outline-none focus:border-primary transition-colors"
                required
              />
              <div className="grid grid-cols-2 gap-4">
                <input
                  type="text"
                  name="city"
                  placeholder="City"
                  value={formData.city}
                  onChange={handleChange}
                  className="col-span-1 px-4 py-3 border-2 border-border rounded-lg focus:outline-none focus:border-primary transition-colors"
                  required
                />
                <input
                  type="text"
                  name="state"
                  placeholder="State"
                  value={formData.state}
                  onChange={handleChange}
                  className="col-span-1 px-4 py-3 border-2 border-border rounded-lg focus:outline-none focus:border-primary transition-colors"
                />
              </div>
              <input
                type="text"
                name="zipCode"
                placeholder="ZIP Code"
                value={formData.zipCode}
                onChange={handleChange}
                className="w-full px-4 py-3 border-2 border-border rounded-lg focus:outline-none focus:border-primary transition-colors"
                required
              />
            </section>

            {/* Payment Information */}
            <section className="space-y-4 border-t border-border pt-8">
              <h2 className="text-2xl font-bold text-foreground">Payment Information</h2>
              <input
                type="text"
                name="cardName"
                placeholder="Cardholder Name"
                value={formData.cardName}
                onChange={handleChange}
                className="w-full px-4 py-3 border-2 border-border rounded-lg focus:outline-none focus:border-primary transition-colors"
                required
              />
              <input
                type="text"
                name="cardNumber"
                placeholder="Card Number"
                value={formData.cardNumber}
                onChange={handleChange}
                className="w-full px-4 py-3 border-2 border-border rounded-lg focus:outline-none focus:border-primary transition-colors"
                required
              />
              <div className="grid grid-cols-2 gap-4">
                <input
                  type="text"
                  name="cardExpiry"
                  placeholder="MM/YY"
                  value={formData.cardExpiry}
                  onChange={handleChange}
                  className="col-span-1 px-4 py-3 border-2 border-border rounded-lg focus:outline-none focus:border-primary transition-colors"
                  required
                />
                <input
                  type="text"
                  name="cardCVC"
                  placeholder="CVC"
                  value={formData.cardCVC}
                  onChange={handleChange}
                  className="col-span-1 px-4 py-3 border-2 border-border rounded-lg focus:outline-none focus:border-primary transition-colors"
                  required
                />
              </div>
            </section>

            <button
              type="submit"
              disabled={isProcessing}
              className={`w-full py-4 rounded-lg font-semibold text-lg transition-all ${
                isProcessing
                  ? 'bg-muted text-muted-foreground cursor-not-allowed'
                  : 'bg-primary text-primary-foreground hover:opacity-90'
              }`}
            >
              {isProcessing ? 'Processing...' : 'Place Order'}
            </button>
          </form>
        </div>

        {/* Order Summary */}
        <div className="h-fit sticky top-24 bg-white/60 backdrop-blur-md rounded-lg p-8 border border-border">
          <h2 className="text-2xl font-bold text-foreground mb-6">Order Summary</h2>

          <div className="space-y-4 mb-6 max-h-64 overflow-y-auto">
            {items.map((item) => (
              <div key={item.id} className="flex gap-3 pb-4 border-b border-border">
                <div className="relative h-16 w-16 rounded-lg overflow-hidden flex-shrink-0 bg-secondary">
                  <Image
                    src={item.productImage}
                    alt={item.productName}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-foreground text-sm">{item.productName}</p>
                  <p className="text-xs text-muted-foreground">
                    {item.size} · {item.color}
                  </p>
                  <p className="text-sm font-medium text-foreground mt-1">
                    {item.quantity} × ${item.price}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-2 border-t border-border pt-6">
            <div className="flex justify-between text-foreground">
              <span>Subtotal:</span>
              <span>${getTotal().toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-foreground">
              <span>Shipping:</span>
              <span>Free</span>
            </div>
            <div className="flex justify-between text-foreground">
              <span>Tax:</span>
              <span>${(getTotal() * 0.1).toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-lg font-bold text-foreground pt-4 border-t border-border">
              <span>Total:</span>
              <span>${(getTotal() * 1.1).toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
