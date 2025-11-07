"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import QuantitySelector from "./quantity-selector"

export default function ProductCard({ product, onAddToCart }) {
  const [quantity, setQuantity] = useState(1)
  const [loading, setLoading] = useState(false)

  const handleAddToCart = async () => {
    setLoading(true)
    try {
      await onAddToCart(product.id, quantity)
      setQuantity(1)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="hover:shadow-lg transition-shadow h-full flex flex-col">
      <CardHeader>
        <CardTitle className="text-lg line-clamp-2">{product.name}</CardTitle>
        <CardDescription className="line-clamp-2">{product.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-1">
        <p className="text-2xl font-bold text-primary mb-4">${product.price.toFixed(2)}</p>
        {product.category && <p className="text-xs text-muted-foreground mb-4 capitalize">{product.category}</p>}
      </CardContent>
      <CardFooter className="flex-col gap-3 w-full">
        <QuantitySelector quantity={quantity} onQuantityChange={setQuantity} />
        <Button onClick={handleAddToCart} disabled={loading} className="w-full">
          {loading ? "Adding..." : "Add to Cart"}
        </Button>
      </CardFooter>
    </Card>
  )
}
