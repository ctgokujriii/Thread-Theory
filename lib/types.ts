export type Size = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL'
export type Color = string

export interface Product {
  id: string
  name: string
  price: number
  category: string
  images: string[]
  sizes: Size[]
  colors: Array<{
    name: string
    hex: string
  }>
  description: string
}

export interface CartItem {
  id: string
  productId: string
  productName: string
  productImage: string
  price: number
  size: Size
  color: string
  colorHex: string
  quantity: number
}

export interface CheckoutInfo {
  firstName: string
  lastName: string
  email: string
  phone: string
  address: string
  city: string
  state: string
  zipCode: string
  cardName: string
  cardNumber: string
  cardExpiry: string
  cardCVC: string
}
