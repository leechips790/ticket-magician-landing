# 🚀 Deployment Guide

## Quick Deploy to Vercel (5 minutes)

### Option 1: Vercel CLI (Fastest)

```bash
# Make sure you're in the landing-page directory
cd /Users/brad/.openclaw/workspace/ticket-magician/landing-page

# Install Vercel CLI globally (if not already installed)
npm i -g vercel

# Login to Vercel (will open browser)
vercel login

# Deploy to production
vercel --prod
```

**Follow the prompts:**
1. "Set up and deploy?" → **Yes**
2. "Which scope?" → Select your account
3. "Link to existing project?" → **No**
4. "What's your project's name?" → **ticket-magician**
5. "In which directory is your code located?" → **.**
6. "Override settings?" → **No**

**Result:** Your site will be live at `https://ticket-magician.vercel.app`

---

### Option 2: GitHub + Vercel Dashboard

**Step 1: Push to GitHub**
```bash
cd /Users/brad/.openclaw/workspace/ticket-magician/landing-page

# Initialize git (if not already)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: Ticket Magician landing page"

# Create GitHub repo (go to github.com/new)
# Name it: ticket-magician

# Add remote (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/ticket-magician.git

# Push
git push -u origin main
```

**Step 2: Connect to Vercel**
1. Go to https://vercel.com/new
2. Click "Import Git Repository"
3. Select your GitHub repo: `ticket-magician`
4. Click "Import"
5. Vercel will auto-detect Next.js settings
6. Click "Deploy"
7. Wait 2-3 minutes for build
8. Site is live!

---

## Custom Domain Setup

Once deployed, connect your domain:

### Step 1: Add Domain in Vercel
1. Go to your project in Vercel dashboard
2. Click **Settings** → **Domains**
3. Enter your domain: `ticketmagician.com`
4. Click **Add**

### Step 2: Update DNS Records

Go to your domain registrar (Namecheap, Google Domains, etc.):

**Add these DNS records:**

| Type  | Name | Value                 | TTL  |
|-------|------|-----------------------|------|
| A     | @    | 76.76.21.21          | 3600 |
| CNAME | www  | cname.vercel-dns.com | 3600 |

**Delete any existing A or CNAME records** for `@` and `www`

### Step 3: Wait for DNS Propagation
- Typically takes 5-30 minutes
- Check status in Vercel dashboard (Settings → Domains)
- When it shows green checkmark, you're live!

**Test:** Visit https://ticketmagician.com

---

## Post-Deployment Checklist

After deploying, verify:

- [ ] Home page loads correctly
- [ ] Calculator widget works (test all 3 teams)
- [ ] Form submission works (use your email to test)
- [ ] All sections visible: Hero, Calculator, Social Proof, How It Works, Form, Footer
- [ ] Mobile responsive (test on phone or use Chrome DevTools)
- [ ] Fast load time (<2 seconds)
- [ ] Update phone number in footer (if needed)
- [ ] Update email in footer (if needed)

---

## Environment Variables (Optional)

If you want form submissions to go to Airtable instead of just console.log:

### Create Airtable API Key
1. Go to https://airtable.com/account
2. Generate API key
3. Copy your Base ID from Airtable URL

### Add to Vercel
1. Vercel Dashboard → Your Project → Settings → Environment Variables
2. Add:
   - `AIRTABLE_API_KEY` = your_api_key
   - `AIRTABLE_BASE_ID` = your_base_id
3. Redeploy

### Update Code
In `app/components/LeadForm.tsx`, replace console.log with:
```typescript
const response = await fetch('/api/leads', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(formData),
});
```

Create `app/api/leads/route.ts`:
```typescript
import { NextResponse } from 'next/server';
import Airtable from 'airtable';

const base = new Airtable({ 
  apiKey: process.env.AIRTABLE_API_KEY 
}).base(process.env.AIRTABLE_BASE_ID!);

export async function POST(request: Request) {
  const data = await request.json();
  
  await base('Leads').create([{
    fields: {
      'First Name': data.name.split(' ')[0],
      'Last Name': data.name.split(' ').slice(1).join(' '),
      'Company': data.company,
      'Phone': data.phone,
      'Team': data.team,
      'Message': data.message,
      'Lead Source': 'Landing Page',
      'Status': 'New',
    },
  }]);

  return NextResponse.json({ success: true });
}
```

Install Airtable SDK:
```bash
npm install airtable
```

Redeploy:
```bash
vercel --prod
```

---

## Troubleshooting

### Build Fails
**Error:** `Module not found` or `Cannot find module`
**Fix:**
```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Site is Slow
**Issue:** Large images or unoptimized assets
**Fix:** 
- Use Next.js `<Image>` component (already implemented)
- Enable Vercel analytics to identify bottlenecks

### Form Not Submitting
**Issue:** Console shows errors
**Fix:**
- Check browser console for error messages
- Verify all form fields are filled
- Test with different browsers

### DNS Not Propagating
**Issue:** Domain shows "DNS not configured" after 1 hour
**Fix:**
- Double-check DNS records (A and CNAME)
- Use https://www.whatsmydns.net to check propagation
- Clear browser cache and try incognito mode
- Can take up to 48 hours in rare cases

---

## Updates & Redeployment

To make changes after initial deployment:

### Via Vercel CLI
```bash
# Make your changes to code
# Then:
vercel --prod
```

### Via GitHub (if using Option 2)
```bash
# Make your changes
git add .
git commit -m "Update: description of changes"
git push

# Vercel will auto-deploy in 2-3 minutes
```

---

## Monitoring & Analytics

### Add Google Analytics (Optional)
1. Create account: https://analytics.google.com
2. Get tracking ID (G-XXXXXXXXXX)
3. Add to `app/layout.tsx`:
```typescript
import Script from 'next/script';

// In the <head> or <body>:
<Script
  src={`https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX`}
  strategy="afterInteractive"
/>
<Script id="google-analytics" strategy="afterInteractive">
  {`
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-XXXXXXXXXX');
  `}
</Script>
```

4. Redeploy

---

## Cost

**Vercel Hosting:** Free tier includes:
- 100GB bandwidth/month
- Unlimited projects
- Automatic SSL
- Edge network (fast globally)

**You won't pay anything unless you exceed 100GB bandwidth** (which would require 100,000+ visitors/month)

---

## Support

**Vercel Docs:** https://vercel.com/docs
**Next.js Docs:** https://nextjs.org/docs

**Common Issues:**
- Deployment logs: Vercel Dashboard → Deployments → Click deployment → View logs
- Runtime logs: Vercel Dashboard → Project → Logs tab

---

## Next Steps After Deployment

1. ✅ Share URL with 2-3 friends for feedback
2. ✅ Test on mobile devices
3. ✅ Set up Google Analytics (optional)
4. ✅ Add URL to business cards, email signature
5. ✅ Use in text message campaigns: "Check out [URL] for details"
6. ✅ Update social media profiles with link

---

**Your site is now live!** 🎉

People can:
- Calculate their earnings
- Submit their info
- Learn about your service
- See social proof

**Now go get those leads!** 📱
