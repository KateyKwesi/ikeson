# Ikeson25 Express Enterprise - Website

A modern, professional website for Ikeson25 Express Enterprise built with Next.js, React, and Supabase.

## Features

- **Service Overview**: Display 4 core services (Cleaning, Mobile Money, Steel Bending, Car Dealership)
- **Service Inquiry Forms**: Customers can submit inquiries for each service
- **Car Listings**: Browse available vehicles with detailed information
- **Car Inquiry System**: Request information about specific cars
- **Contact Forms**: Multiple ways for customers to reach out
- **Modern Design**: Professional UI with responsive layout
- **Database Integration**: Supabase for data persistence

## Services

1. **Cleaning Services**
   - Home & Office Cleaning
   - Post-Construction Clean-Up
   - Deep Cleaning
   - Move-In / Move-Out Cleaning

2. **Mobile Money Services**
   - MTN Momo
   - Vodafone Cash
   - Fast & Reliable Transactions

3. **Steel Bending Works**
   - Steel Railings & Gates
   - Fabrication & Welding
   - Steel Bending & Repairs

4. **Car Dealership**
   - Buy & Sell All Brands
   - New & Pre-Owned Vehicles
   - Quick & Easy Transactions

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm (or npm)
- Supabase account

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   pnpm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env.local
   ```

4. Add your Supabase credentials to `.env.local`:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`

### Database Setup

The database tables need to be created in your Supabase project. Follow these steps:

1. Go to your Supabase dashboard
2. Navigate to the SQL editor
3. Create the schema by running the SQL from `scripts/01-create-schema.sql`
4. Seed the database with cars by running the SQL from `scripts/02-seed-cars.sql`

Alternatively, you can use the Supabase CLI:
```bash
supabase db push
```

### Running the Development Server

```bash
pnpm dev
```

The application will be available at `http://localhost:3000`

## Project Structure

```
├── app/
│   ├── api/
│   │   ├── inquiries/route.ts        # Service inquiry endpoint
│   │   ├── cars/route.ts              # Car listing endpoint
│   │   ├── contact/route.ts           # Contact form endpoint
│   │   └── car-inquiries/route.ts     # Car inquiry endpoint
│   ├── layout.tsx                     # Root layout
│   ├── page.tsx                       # Home page
│   └── globals.css                    # Global styles
├── components/
│   ├── header.tsx                     # Header with contact info
│   ├── hero.tsx                       # Hero section
│   ├── services-overview.tsx          # Services grid
│   ├── service-details.tsx            # Detailed service cards
│   ├── car-listings.tsx               # Car inventory
│   └── footer.tsx                     # Footer with links
├── scripts/
│   ├── 01-create-schema.sql           # Database schema
│   ├── 02-seed-cars.sql               # Sample car data
│   └── setup-db.js                    # Setup instructions
└── public/                            # Static assets
```

## Database Schema

### Tables

- **service_inquiries**: Stores service inquiry submissions
- **bookings**: Stores booking/appointment requests
- **cars**: Car inventory with details
- **contact_submissions**: General contact form submissions

All tables have Row Level Security (RLS) enabled to allow anonymous inserts for form submissions.

## API Routes

### POST /api/inquiries
Submit an inquiry for any service.

**Request body:**
```json
{
  "service_type": "cleaning|mobile-money|steel|cars",
  "name": "string",
  "email": "string",
  "phone": "string",
  "message": "string (optional)"
}
```

### GET /api/cars
Fetch all available cars.

**Response:**
```json
[
  {
    "id": 1,
    "brand": "Toyota",
    "model": "Corolla",
    "year": 2023,
    "price": 25000,
    "condition": "New",
    "description": "...",
    "image_url": "..."
  }
]
```

### POST /api/contact
Submit a general contact form.

### POST /api/car-inquiries
Submit an inquiry about a specific car.

## Contact Information

- **Phone**: 0245 595 556
- **Email**: ikeson25enterprise@gmail.com
- **WhatsApp**: Available on contact page
- **Location**: Spintex Road, Accra, Ghana

## Tech Stack

- **Framework**: Next.js 16
- **UI Library**: React 19
- **Styling**: Tailwind CSS
- **Database**: Supabase (PostgreSQL)
- **Forms**: React Hook Form
- **Validation**: Zod
- **Icons**: Lucide React
- **Deployment**: Vercel (recommended)

## Deployment

### Vercel

1. Push your code to GitHub
2. Connect your GitHub repository to Vercel
3. Add environment variables in Vercel dashboard:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
4. Deploy!

## Form Submissions

All form submissions are automatically saved to the Supabase database:

- **Service Inquiries** → `service_inquiries` table
- **Car Inquiries** → `bookings` table
- **Contact Forms** → `contact_submissions` table

You can view all submissions in your Supabase dashboard.

## Customization

### Adding More Services

Edit `components/service-details.tsx` to add new services to the `serviceDetails` array.

### Updating Contact Information

Update the contact details in:
- `components/header.tsx`
- `components/footer.tsx`

### Styling

Colors and styles are defined using Tailwind CSS. Customize:
- `tailwind.config.ts` - Color scheme
- `app/globals.css` - Global styles
- Component `className` attributes

## Support

For issues or questions:
1. Check the [Next.js documentation](https://nextjs.org)
2. Review [Supabase documentation](https://supabase.com/docs)
3. Contact Ikeson25: ikeson25enterprise@gmail.com

## License

Created with v0 by Vercel
