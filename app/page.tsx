"use client"

import { useState, useEffect } from "react"
import { Loader2 } from "lucide-react"
import ProductGrid from "@/components/product-grid"
import CartView from "@/components/cart-view"
import CheckoutModal from "@/components/checkout-modal"
import Header from "@/components/header"

export default function Home() {
  const [cartItems, setCartItems] = useState([])
  const [showCheckout, setShowCheckout] = useState(false)
  const [showReceipt, setShowReceipt] = useState(false)
  const [receipt, setReceipt] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadCart()
  }, [])

  const loadCart = async () => {
    try {
      const res = await fetch("/api/cart")
      if (res.ok) {
        const data = await res.json()
        setCartItems(data.items || [])
      }
    } catch (error) {
      console.error("Failed to load cart:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleAddToCart = async (productId, quantity) => {
    try {
      const res = await fetch("/api/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId, quantity }),
      })
      if (res.ok) {
        const data = await res.json()
        setCartItems(data.items)
      }
    } catch (error) {
      console.error("Failed to add to cart:", error)
    }
  }

  const handleRemoveFromCart = async (cartItemId) => {
    try {
      const res = await fetch(`/api/cart/${cartItemId}`, { method: "DELETE" })
      if (res.ok) {
        const data = await res.json()
        setCartItems(data.items)
      }
    } catch (error) {
      console.error("Failed to remove from cart:", error)
    }
  }

  const handleCheckout = async (checkoutData) => {
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(checkoutData),
      })
      if (res.ok) {
        const data = await res.json()
        setReceipt(data.receipt)
        setShowReceipt(true)
        setShowCheckout(false)
        setCartItems([])
      }
    } catch (error) {
      console.error("Checkout failed:", error)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-background">
      <Header cartCount={cartItems.length} />

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <ProductGrid onAddToCart={handleAddToCart} />
          </div>
          <div className="lg:col-span-1">
            <CartView items={cartItems} onRemove={handleRemoveFromCart} onCheckout={() => setShowCheckout(true)} />
          </div>
        </div>
      </div>

      {showCheckout && (
        <CheckoutModal items={cartItems} onClose={() => setShowCheckout(false)} onCheckout={handleCheckout} />
      )}

      {showReceipt && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-card rounded-lg shadow-lg max-w-md w-full p-8 text-center">
            <div className="text-4xl mb-4">✓</div>
            <h2 className="text-2xl font-bold mb-2">Order Confirmed!</h2>
            <p className="text-muted-foreground mb-4">Thank you for your purchase</p>

            <div className="bg-secondary/20 rounded p-4 mb-6 text-left">
              <p className="text-sm text-muted-foreground">Order ID: {receipt?.orderId}</p>
              <p className="text-lg font-bold mb-2">Total: ${receipt?.total.toFixed(2)}</p>
              <p className="text-xs text-muted-foreground">{receipt?.timestamp}</p>
            </div>

            <button
              onClick={() => {
                setShowReceipt(false)
                setReceipt(null)
              }}
              className="w-full bg-primary text-primary-foreground py-2 px-4 rounded-md hover:bg-primary/90 transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      )}
    </main>
  )
}
