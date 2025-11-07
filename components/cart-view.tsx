"use client"

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Trash2, ShoppingCart } from "lucide-react"

export default function CartView({ items, onRemove, onCheckout } : any) {
  const total = items.reduce((sum : any, item: any)  => sum + item.price * item.quantity, 0)
  const itemCount = items.reduce((sum : any, item: any) => sum + item.quantity, 0)

  if (items.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Shopping Cart</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center py-12">
          <ShoppingCart className="w-12 h-12 text-muted-foreground mb-2 opacity-50" />
          <p className="text-muted-foreground text-center">Your cart is empty</p>
          <p className="text-sm text-muted-foreground text-center mt-1">Add products to get started</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="sticky top-4">
      <CardHeader>
        <CardTitle>Shopping Cart</CardTitle>
        <CardDescription>
          {itemCount} item(s), {items.length} product(s)
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4 max-h-96 overflow-y-auto">
          {items.map((item) => (
            <div key={item.id} className="flex justify-between items-start border-b pb-3 last:border-0">
              <div className="flex-1">
                <p className="font-semibold text-sm">{item.name}</p>
                <p className="text-xs text-muted-foreground">
                  {item.quantity}x ${item.price.toFixed(2)} = ${(item.quantity * item.price).toFixed(2)}
                </p>
              </div>
              <button
                onClick={() => onRemove(item.id)}
                className="ml-2 p-2 hover:bg-destructive/10 rounded transition-colors flex-shrink-0"
                aria-label="Remove item"
              >
                <Trash2 className="w-4 h-4 text-destructive" />
              </button>
            </div>
          ))}
        </div>

        <div className="mt-6 pt-4 border-t space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Subtotal:</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground text-sm">Tax (estimated):</span>
            <span className="text-sm">${(total * 0.08).toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-lg font-bold pt-2 border-t">
            <span>Total:</span>
            <span className="text-primary">${(total * 1.08).toFixed(2)}</span>
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <Button onClick={onCheckout} disabled={items.length === 0} className="w-full" size="lg">
          Proceed to Checkout
        </Button>
      </CardFooter>
    </Card>
  )
}
