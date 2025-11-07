import { type NextRequest, NextResponse } from "next/server"

export async function POST(req: NextRequest) {
  try {
    const { name, email, address, cartItems } = await req.json()

    // Validation
    if (!name || !email || !address) {
      return NextResponse.json({ error: "Missing required fields", success: false }, { status: 400 })
    }

    if (!Array.isArray(cartItems) || cartItems.length === 0) {
      return NextResponse.json({ error: "Cart is empty", success: false }, { status: 400 })
    }

    // Calculate total
    const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)

    // Generate order ID and timestamp
    const orderId = `ORD-${Date.now()}`
    const timestamp = new Date().toLocaleString()

    // Mock receipt (in production, would save to database)
    const receipt = {
      orderId,
      customerName: name,
      customerEmail: email,
      total: Number.parseFloat(total.toFixed(2)),
      items: cartItems,
      timestamp,
    }

    // Log for debugging
    console.log(" Order processed:", receipt)

    return NextResponse.json({ receipt, success: true }, { status: 200 })
  } catch (error) {
    console.error(" Checkout error:", error)
    return NextResponse.json({ error: "Checkout failed", success: false }, { status: 500 })
  }
}
