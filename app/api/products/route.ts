import { NextResponse } from "next/server"

const mockProducts = [
  {
    id: "1",
    name: "Wireless Headphones",
    description: "Premium noise-cancelling wireless headphones with 30-hour battery",
    price: 199.99,
    category: "Electronics",
  },
  {
    id: "2",
    name: "Smart Watch",
    description: "Feature-rich smartwatch with health tracking and notifications",
    price: 299.99,
    category: "Electronics",
  },
  {
    id: "3",
    name: "USB-C Hub",
    description: "7-in-1 USB-C hub with HDMI, USB 3.0, and SD card reader",
    price: 49.99,
    category: "Accessories",
  },
  {
    id: "4",
    name: "Portable SSD",
    description: "1TB portable SSD with lightning-fast transfer speeds",
    price: 129.99,
    category: "Storage",
  },
  {
    id: "5",
    name: "Mechanical Keyboard",
    description: "RGB mechanical keyboard with cherry MX switches",
    price: 159.99,
    category: "Peripherals",
  },
  {
    id: "6",
    name: "Webcam 4K",
    description: "Ultra HD 4K webcam with auto-focus and built-in microphone",
    price: 89.99,
    category: "Accessories",
  },
  {
    id: "7",
    name: "Phone Stand",
    description: "Adjustable phone stand compatible with all devices",
    price: 24.99,
    category: "Accessories",
  },
  {
    id: "8",
    name: "Laptop Cooling Pad",
    description: "Efficient cooling pad with adjustable fan speeds",
    price: 39.99,
    category: "Cooling",
  },
]

export async function GET() {
  try {
    return NextResponse.json({ products: mockProducts, success: true }, { status: 200 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch products", success: false }, { status: 500 })
  }
}
