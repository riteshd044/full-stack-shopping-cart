const sessionCarts = new Map<string, any[]>()

export function getCart(sessionId: string) {
  if (!sessionCarts.has(sessionId)) {
    sessionCarts.set(sessionId, [])
  }
  return sessionCarts.get(sessionId) || []
}

export function addToCart(sessionId: string, item: any) {
  const cart = getCart(sessionId)
  const existingItem = cart.find((i) => i.productId === item.productId)
  if (existingItem) {
    existingItem.quantity += item.quantity
  } else {
    cart.push(item)
  }
  return cart
}

export function removeFromCart(sessionId: string, itemId: string) {
  const cart = getCart(sessionId)
  return cart.filter((item) => item.id !== itemId)
}

export function clearCart(sessionId: string) {
  sessionCarts.set(sessionId, [])
  return []
}
