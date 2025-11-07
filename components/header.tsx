"use client"

import { ShoppingCart, MessageCircle } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

export default function Header({ cartCount} : any) {
  const pathname = usePathname()

  return (
    <header className="bg-card border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-5 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">VC</span>
          </div>
          <h1 className="text-2xl font-bold text-foreground">Vibe Commerce</h1>
        </Link>

        <div className="flex items-center gap-6">
          <nav className="hidden sm:flex items-center gap-6">
            <Link
              href="/"
              className={`flex items-center gap-2 text-sm font-medium transition-colors ${
                pathname === "/" ? "text-primary" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <ShoppingCart className="w-5 h-5" />
              Shop
            </Link>
            <Link
              href="/chat"
              className={`flex items-center gap-2 text-sm font-medium transition-colors ${
                pathname === "/chat" ? "text-primary" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <MessageCircle className="w-5 h-5" />
              Support
            </Link>
          </nav>

          {/* Cart badge */}
          <Link
            href="/"
            className="flex items-center gap-2 bg-secondary text-secondary-foreground px-4 py-2 rounded-lg hover:bg-secondary/90 transition-colors"
          >
            <ShoppingCart className="w-5 h-5" />
            <span className="font-semibold text-sm">{cartCount}</span>
          </Link>
        </div>
      </div>
    </header>
  )
}
