# Own The Pie - MVP Specification

## Project Overview
- **Name**: Own The Pie
- **Type**: Tokenized Real Estate Investment Platform (Web3)
- **Category**: Multi-family property investment with revenue sharing
- **Core Functionality**: Fractional ownership of multi-family properties via revenue-share tokens, deployed on Base (Ethereum L2)
- **Target Users**: Retail investors seeking passive income from real estate without direct ownership

## Technology Stack
- **Frontend**: Next.js 14 (App Router) + TypeScript + Tailwind CSS
- **Web3**: viem + wagmi (Base chain)
- **Backend**: Next.js API routes + Supabase (for off-chain data)
- **Database**: Supabase (PostgreSQL)
- **Styling**: Tailwind CSS with custom "pie" theme

## Token Model (Revenue-Share, NOT Equity)
- Each property = "Pie" (ERC-20 token)
- Investors buy "Pie Slices" (fractional tokens)
- Tokens represent share of MONTHLY RENT (not equity ownership)
- Revenue distribution handled off-chain initially (manual/API), on-chain later

## Core Pages & Features

### 1. Landing Page (`/`)
- Hero: "Own Real Estate. Be The Bank." with pie branding
- How it works (5 steps with animations)
- Featured properties ("The Oven" - ready for funding)
- Stats: Total properties, investors, distributed
- CTA: Connect wallet or sign up

### 2. Properties Marketplace (`/marketplace`)
- Grid of properties ("Pies")
- Filters: Location, size, target yield, funding progress
- Each property card shows:
  - Property image
  - Name (e.g., "Sunset Apartments")
  - Location
  - Units / Price
  - Target yield %
  - Funding progress bar
  - "Buy Slices" button

### 3. Property Detail (`/property/[id]`)
- Property overview (photos, description, amenities)
- Financial projections (rent, expenses, net yield)
- Token distribution chart
- Funding progress
- Buy slices form (connect wallet → select amount → purchase)
- Historical distributions (mock data for MVP)

### 4. Dashboard (`/dashboard`)
- Connected wallet view
- Portfolio: Pie slices owned
- Total value, monthly earnings
- Active distributions
- Transaction history

### 5. About (`/about`)
- Mission, vision
- Team
- How it works (detailed)
- Lingo glossary (Pie, Slice, Chef, etc.)

### 6. FAQ (`/faq`)
- Common questions about revenue-share vs equity
- Risk disclosures
- How distributions work

## UI/UX Design

### Color Palette
- **Primary**: `#FF6B35` (warm orange - pie crust)
- **Secondary**: `#F7C59F` (pie filling)
- **Accent**: `#2E4057` (crust edge / text)
- **Background**: `#FFF8F0` (warm cream)
- **Success**: `#4CAF50` (green for gains)
- **Warning**: `#FFC107` (amber)

### Typography
- Headings: Bold, modern sans-serif
- Body: Clean, readable
- Numbers: Monospace for financial data

### Visual Elements
- Pie chart icons throughout
- Progress bars styled as pie slices
- Smooth animations on page transitions
- Mobile-responsive layout

## Data Models (Supabase)

### Properties Table
```sql
properties (
  id UUID PRIMARY KEY,
  name TEXT,
  address TEXT,
  city TEXT,
  state TEXT,
  units INTEGER,
  purchase_price INTEGER,
  target_annual_yield DECIMAL,
  status TEXT (scouting/funding/live/sold),
  image_url TEXT,
  description TEXT,
  created_at TIMESTAMP
)
```

### Investments Table
```sql
investments (
  id UUID PRIMARY KEY,
  property_id UUID,
  wallet_address TEXT,
  slices_purchased DECIMAL,
  total_invested INTEGER,
  created_at TIMESTAMP
)
```

### Distributions Table
```sql
distributions (
  id UUID PRIMARY KEY,
  property_id UUID,
  amount INTEGER,
  distributed_at TIMESTAMP,
  period_start DATE,
  period_end DATE
)
```

## API Routes

### `/api/properties`
- GET: List all properties with funding progress

### `/api/properties/[id]`
- GET: Single property details

### `/api/invest`
- POST: Record investment (wallet + property + amount)

### `/api/distributions/[propertyId]`
- GET: Distribution history for property

## Environment Variables
```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
NEXT_PUBLIC_BASE_CHAIN_ID=8453
NEXT_PUBLIC_WALLET_CONNECT_PROJECT_ID=
```

## MVP Scope (Phase 1)
1. ✅ Landing page with branding
2. ✅ Marketplace with mock properties (3 sample properties)
3. ✅ Property detail with mock data
4. ✅ Dashboard with mock portfolio (no real wallet yet)
5. ✅ About + FAQ pages
6. ✅ Responsive design
7. ❌ Real wallet connection (skip for MVP, mock it)
8. ❌ Real token integration (skip, use mock data)

## Acceptance Criteria
- [ ] Landing page loads with hero and property previews
- [ ] Marketplace shows filterable property list
- [ ] Property detail shows funding progress and financial data
- [ ] Dashboard shows mock portfolio with earnings
- [ ] All pages responsive on mobile
- [ ] No console errors
- [ ] Build passes successfully