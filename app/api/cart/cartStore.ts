// app/api/cart/cartStore.ts
export type CartItem = {
    id: string
    productId: string
    name: string
    price: number
    quantity: number
  }
  
  let cart: CartItem[] = []
  
  export function getCart() {
    return cart
  }
  
  export function addToCart(item: CartItem) {
    cart.push(item)
    return cart
  }
  
  // returns { removed: boolean, cart: CartItem[] }
  export function removeFromCart(id: string) {
    const before = cart.length
    cart = cart.filter(
      (i) => i && String(i.id) !== String(id) && String(i._id) !== String(id)
    )
    const removed = cart.length < before
    return { removed, cart }
  }
  
  export function clearCart() {
    cart = []
    return cart
  }
  
  export function findCartItem(id: string) {
    return cart.find((i) => i && (String(i.id) === String(id) || String(i._id) === String(id)))
  }