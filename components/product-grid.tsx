"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import ProductCard from "./product-card"
import { Loader2, AlertCircle, RotateCw } from "lucide-react"

export default function ProductGrid({ onAddToCart }) {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [useFakeStore, setUseFakeStore] = useState(false)

  useEffect(() => {
    fetchProducts()
  }, [useFakeStore])

  const fetchProducts = async () => {
    try {
      setLoading(true)
      setError(null)
      const endpoint = useFakeStore ? "/api/fake-store" : "/api/products"
      const res = await fetch(endpoint)
      if (!res.ok) throw new Error("Failed to load products")
      const data = await res.json()
      setProducts(data.products)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-foreground mb-2">Featured Products</h2>
        <p className="text-muted-foreground">Discover our curated collection</p>

        <div className="flex gap-2 mt-4">
          <Button onClick={() => setUseFakeStore(!useFakeStore)} variant="outline" size="sm" className="text-xs">
            {useFakeStore ? "Mock Data" : "Fake Store API"}
          </Button>
          {error && (
            <Button onClick={fetchProducts} variant="outline" size="sm" className="text-xs bg-transparent">
              <RotateCw className="w-3 h-3 mr-1" />
              Retry
            </Button>
          )}
        </div>
      </div>

      {error && (
        <Card className="border-destructive mb-6 bg-destructive/5">
          <CardContent className="pt-6 flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0" />
            <span className="text-sm text-foreground">{error}</span>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
        ))}
      </div>
    </div>
  )
}
