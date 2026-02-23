# Ticket Magician Landing Page

Modern, conversion-optimized landing page for season ticket monetization service.

## Features

- **Hero Section** with clear value proposition
- **Interactive Calculator** to estimate earnings
- **Lead Capture Form** with TCPA compliance
- **Social Proof** with testimonials and stats
- **How It Works** section explaining the process
- Mobile-first, responsive design
- Built with Next.js 14, TypeScript, and Tailwind CSS

## Local Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Visit http://localhost:3000

## Deploy to Vercel

### Option 1: Vercel CLI (Fastest)

```bash
# Install Vercel CLI globally
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# Deploy to production
vercel --prod
```

### Option 2: GitHub + Vercel Dashboard

1. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Ticket Magician landing page"
   git remote add origin https://github.com/YOUR_USERNAME/ticket-magician.git
   git push -u origin main
   ```

2. **Connect to Vercel:**
   - Go to https://vercel.com/new
   - Import your GitHub repository
   - Click "Deploy"
   - Done! Vercel will auto-deploy on every push

### Custom Domain Setup

1. **In Vercel Dashboard:**
   - Go to your project → Settings → Domains
   - Add your custom domain (e.g., `ticketmagician.com`)

2. **Update DNS Records:**
   - Add CNAME record: `www` → `cname.vercel-dns.com`
   - Add A record: `@` → `76.76.21.21`

3. **Wait for DNS propagation** (5-30 minutes)

## Environment Variables

Currently none required. When you add form submission backend:

```bash
# .env.local
NEXT_PUBLIC_API_URL=https://your-api.com
AIRTABLE_API_KEY=your_key_here
AIRTABLE_BASE_ID=your_base_id
```

## Form Submission Integration

The form currently logs to console. To integrate with Airtable:

1. Create API route: `app/api/leads/route.ts`
2. Add Airtable SDK: `npm install airtable`
3. Update `LeadForm.tsx` to POST to `/api/leads`

Example API route:

```typescript
import Airtable from 'airtable';
import { NextResponse } from 'next/server';

const base = new Airtable({ apiKey: process.env.AIRTABLE_API_KEY }).base(
  process.env.AIRTABLE_BASE_ID!
);

export async function POST(request: Request) {
  const data = await request.json();
  
  await base('Leads').create([
    {
      fields: {
        Name: data.name,
        Company: data.company,
        Phone: data.phone,
        Team: data.team,
        Message: data.message,
        Source: 'Landing Page',
        Status: 'New',
        CreatedAt: new Date().toISOString(),
      },
    },
  ]);

  return NextResponse.json({ success: true });
}
```

## Performance

- Lighthouse Score: 95+
- Mobile-optimized
- Fast page loads with Next.js optimization
- Static generation where possible

## Support

For issues or questions, contact kevin@ticketmagician.com
