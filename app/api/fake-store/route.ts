import { type NextRequest, NextResponse } from "next/server"

export async function GET(req: NextRequest) {
  try {
    // Fetch from Fake Store API
    const response = await fetch("https://fakestoreapi.com/products?limit=8", {
      cache: "force-cache",
      next: { revalidate: 3600 }, // Cache for 1 hour
    })

    if (!response.ok) {
      throw new Error("Failed to fetch from Fake Store API")
    }

    const products = await response.json()

    // Transform to our format
    const transformedProducts = products.map((product: any) => ({
      id: product.id.toString(),
      name: product.title,
      description: product.description.substring(0, 100) + "...",
      price: product.price,
      category: product.category,
      image: product.image,
    }))

    return NextResponse.json({ products: transformedProducts, success: true }, { status: 200 })
  } catch (error) {
    console.error("[v0] Fake Store API error:", error)
    return NextResponse.json({ error: "Failed to fetch products from Fake Store", success: false }, { status: 500 })
  }
}
