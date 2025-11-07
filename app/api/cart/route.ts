import { type NextRequest, NextResponse } from "next/server"
import { getCart, addToCart } from "./cartStore"

// Mock products (same as you had)
const mockProducts = [
  { id: "1", name: "Wireless Headphones", price: 199.99 },
  { id: "2", name: "Smart Watch", price: 299.99 },
  { id: "3", name: "USB-C Hub", price: 49.99 },
  { id: "4", name: "Portable SSD", price: 129.99 },
  { id: "5", name: "Mechanical Keyboard", price: 159.99 },
  { id: "6", name: "Webcam 4K", price: 89.99 },
  { id: "7", name: "Phone Stand", price: 24.99 },
  { id: "8", name: "Laptop Cooling Pad", price: 39.99 },
]

export async function GET() {
  try {
    return NextResponse.json({ items: getCart(), success: true }, { status: 200 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch cart", success: false }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const { productId, quantity } = await req.json()

    if (!productId || !quantity || quantity < 1) {
      return NextResponse.json({ error: "Invalid product ID or quantity", success: false }, { status: 400 })
    }

    const product = mockProducts.find((p) => p.id === productId)
    if (!product) {
      return NextResponse.json({ error: "Product not found", success: false }, { status: 404 })
    }

    // If product already exists in cart (same productId), increase quantity
    const existing = getCart().find((it) => it.productId === productId)
    if (existing) {
      existing.quantity += quantity
      return NextResponse.json({ items: getCart(), success: true }, { status: 200 })
    }

    const cartItem = {
      id: `cart-${Date.now()}-${Math.random()}`,
      productId,
      name: product.name,
      price: product.price,
      quantity,
    }
    addToCart(cartItem)

    return NextResponse.json({ items: getCart(), success: true }, { status: 200 })
  } catch (error) {
    console.error("POST /api/cart error:", error)
    return NextResponse.json({ error: "Failed to add item to cart", success: false }, { status: 500 })
  }
}