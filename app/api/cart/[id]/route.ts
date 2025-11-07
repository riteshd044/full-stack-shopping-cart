import { type NextRequest, NextResponse } from "next/server"
import { getCart, removeFromCart } from "../cartStore"

export async function DELETE(
  req: NextRequest,
  context: { params: { id: string } } | { params: Promise<{ id: string }> }
) {
  try {
    const resolvedParams = await Promise.resolve((context as any).params)
    const id = resolvedParams?.id

    if (!id) {
      console.error("No id found in params")
      return NextResponse.json({ error: "Invalid request - missing id", success: false }, { status: 400 })
    }

    console.log("DELETE /api/cart/[id]", { id, cartBefore: getCart().map((i) => i?.id) })

    const { removed, cart } = removeFromCart(id)

    if (!removed) {
      console.warn("Item not found in cart:", id)
      return NextResponse.json({ error: "Item not found in cart", success: false }, { status: 404 })
    }

    console.log("Cart after delete:", cart)
    return NextResponse.json({ items: cart, success: true }, { status: 200 })
  } catch (error) {
    console.error("Delete cart error:", error)
    return NextResponse.json({ error: "Failed to remove item from cart", success: false }, { status: 500 })
  }
}