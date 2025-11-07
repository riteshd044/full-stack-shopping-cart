"use client"

import { Minus, Plus } from "lucide-react"

interface QuantitySelectorProps {
  quantity: number
  onQuantityChange: (quantity: number) => void
  maxQuantity?: number
  minQuantity?: number
}

export default function QuantitySelector({
  quantity,
  onQuantityChange,
  maxQuantity = 99,
  minQuantity = 1,
}: QuantitySelectorProps) {
  return (
    <div className="flex items-center gap-2 border border-border rounded-md bg-secondary/20 p-1 w-fit">
      <button
        onClick={() => onQuantityChange(Math.max(minQuantity, quantity - 1))}
        disabled={quantity <= minQuantity}
        className="p-1 hover:bg-secondary disabled:opacity-50 disabled:cursor-not-allowed rounded transition-colors"
        aria-label="Decrease quantity"
      >
        <Minus className="w-4 h-4" />
      </button>
      <span className="w-8 text-center font-semibold tabular-nums">{quantity}</span>
      <button
        onClick={() => onQuantityChange(Math.min(maxQuantity, quantity + 1))}
        disabled={quantity >= maxQuantity}
        className="p-1 hover:bg-secondary disabled:opacity-50 disabled:cursor-not-allowed rounded transition-colors"
        aria-label="Increase quantity"
      >
        <Plus className="w-4 h-4" />
      </button>
    </div>
  )
}
