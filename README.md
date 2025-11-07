# Vibe Commerce - Full-Stack Shopping Cart App

A comprehensive full-stack e-commerce shopping cart application built with Next.js, designed to demonstrate core e-commerce functionality for the Vibe Commerce screening.

## Features

### Core Functionality
- **Product Catalog**: Browse 8+ products with details and pricing
- **Shopping Cart**: Add/remove items, adjust quantities, view totals
- **Checkout Process**: Customer info form with validation
- **Order Receipt**: Mock receipt with order ID and timestamp
- **Responsive Design**: Fully responsive mobile-first design

### Bonus Features
- **Fake Store API Integration**: Toggle between mock data and live Fake Store API
- **Error Handling**: Comprehensive error handling and user feedback
- **Input Validation**: Form validation on checkout
- **Session Cart Management**: In-memory cart storage
- **Tax Calculation**: Estimated tax added to total
- **Product Category Display**: Category information for each product

## Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript
- **UI Components**: shadcn/ui with Tailwind CSS v4
- **Backend**: Next.js API Routes (Route Handlers)
- **Storage**: In-memory (Node.js session) - can be replaced with database
- **Icons**: Lucide React
- **Styling**: Tailwind CSS with design tokens

## Project Structure

\`\`\`
vibe-commerce/
├── app/
│   ├── page.tsx                 # Main shopping page
│   ├── layout.tsx              # Root layout
│   ├── globals.css             # Global styles
│   └── api/
│       ├── products/route.ts    # GET products endpoint
│       ├── cart/route.ts        # GET/POST cart endpoints
│       ├── cart/[id]/route.ts  # DELETE cart item endpoint
│       ├── checkout/route.ts    # POST checkout endpoint
│       ├── fake-store/route.ts  # Fake Store API proxy
│       └── cart-storage.ts      # Cart storage utilities
├── components/
│   ├── header.tsx              # App header with cart count
│   ├── product-grid.tsx        # Products listing
│   ├── product-card.tsx        # Individual product card
│   ├── quantity-selector.tsx   # Quantity controls
│   ├── cart-view.tsx           # Cart sidebar
│   └── checkout-modal.tsx      # Checkout form modal
└── public/                      # Static assets
\`\`\`

## API Endpoints

### Products
- **GET** `/api/products` - Fetch all mock products
- **GET** `/api/fake-store` - Fetch products from Fake Store API

### Cart
- **GET** `/api/cart` - Get current cart items
- **POST** `/api/cart` - Add item to cart (body: `{ productId, quantity }`)
- **DELETE** `/api/cart/:id` - Remove item from cart

### Checkout
- **POST** `/api/checkout` - Create order (body: `{ name, email, address, cartItems }`)
  - Returns mock receipt with order ID and timestamp

## Setup & Installation

### Local Development

1. **Clone the repository**
   \`\`\`bash
   git clone <repo-url>
   cd vibe-commerce
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   \`\`\`

3. **Run development server**
   \`\`\`bash
   npm run dev
   \`\`\`

4. **Open browser**
   - Navigate to `http://localhost:3000`

### Using v0 CLI

\`\`\`bash
npx shadcn-cli@latest init
npm run dev
\`\`\`

## Usage

### Adding Products to Cart
1. Browse featured products on the home page
2. Select quantity using + and - buttons
3. Click "Add to Cart" to add to shopping cart
4. View cart on the right sidebar

### Managing Cart
- View all cart items with quantities and prices
- Click trash icon to remove items
- Cart total updates automatically
- Estimated tax (8%) is calculated

### Checkout Process
1. Click "Proceed to Checkout"
2. Enter name, email, and delivery address
3. Review order summary
4. Click "Place Order"
5. View mock receipt with order ID and timestamp

### Switching Data Sources
- Click "Fake Store API" button to load products from https://fakestoreapi.com
- Click "Mock Data" button to return to local mock products
- Retry button appears if API fetch fails

## API Response Examples

### GET /api/products
\`\`\`json
{
  "products": [
    {
      "id": "1",
      "name": "Wireless Headphones",
      "description": "Premium noise-cancelling wireless headphones with 30-hour battery",
      "price": 199.99,
      "category": "Electronics"
    }
  ],
  "success": true
}
\`\`\`

### POST /api/checkout
\`\`\`json
{
  "receipt": {
    "orderId": "ORD-1699564800000",
    "customerName": "John Doe",
    "customerEmail": "john@example.com",
    "total": 539.97,
    "items": [...],
    "timestamp": "11/9/2024, 10:00:00 AM"
  },
  "success": true
}
\`\`\`

## Testing

### Test Scenarios
1. **Add multiple products** - Test cart aggregation
2. **Remove items** - Verify cart updates
3. **Invalid checkout** - Leave fields empty, submit invalid email
4. **Large quantities** - Add many items to test cart limits
5. **API switch** - Toggle Fake Store and verify products load
6. **Complete flow** - Add items → Checkout → Receipt

### Sample Test Data
- Products range from $24.99 to $299.99
- Use any name/email for checkout (validation present)
- Orders generate unique IDs with timestamps

## Performance Considerations

- Products cached via `next.config.mjs` revalidation
- Lazy loading cart on mount
- Optimistic UI updates
- Responsive images with next/image
- Efficient state management with React hooks

## Future Enhancements

- Persistent database integration (MongoDB/PostgreSQL)
- User authentication (Supabase/NextAuth)
- Real payment processing (Stripe)
- Order history and tracking
- Wishlist functionality
- Product filtering and search
- Reviews and ratings
- Inventory management
- Email notifications

## Browser Compatibility

- Chrome/Chromium (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Troubleshooting

### Cart not saving
- Cart is stored in memory; refresh will clear it (design choice for mock app)
- For persistence, implement database storage

### Fake Store API fails
- Check internet connection
- API rate limiting - wait a moment and retry
- Click "Retry" button or switch to mock data

### Checkout validation fails
- Ensure all fields are filled
- Email must contain "@"
- Refresh page if stuck

## Deployment

### Deploy to Vercel

1. Push code to GitHub
2. Connect repository to Vercel
3. Environment variables: None required for mock app
4. Deploy!

\`\`\`bash
vercel deploy
\`\`\`

### Environment Variables (if using database)
\`\`\`
DATABASE_URL=your_database_url
API_KEY=your_api_key
\`\`\`

## Screenshots

[Add screenshots of:
- Product listing page
- Cart view with items
- Checkout form
- Order receipt
- Mobile responsive view]

## Contributing

Contributions welcome! Please feel free to submit PRs or issues.

## License

MIT License - feel free to use this project for learning or commercial purposes.

## Support

For issues or questions:
1. Check troubleshooting section
2. Review API documentation
3. Open an issue on GitHub

---

**Built for Vibe Commerce Screening**
Full-stack e-commerce demonstration with React, Next.js, and REST APIs.
