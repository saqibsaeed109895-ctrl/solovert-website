# Solovert Agency - High-Ticket Contractor Client Acquisition Website

A production-ready Next.js (App Router) full-stack website built for **Solovert**, a specialized growth agency delivering high-ticket homeowner inquiries and verified site surveys exclusively for UK **Loft Conversion** and **Bathroom Renovation** contractors.

---

## 🚀 Tech Stack

- **Framework:** Next.js 15 (App Router, Server Actions, TypeScript)
- **Styling:** Tailwind CSS (Dark luxury contractor theme, custom gradients & glows)
- **Icons:** Lucide React
- **Animations:** Framer Motion
- **Form Management & Validation:** React Hook Form, Zod, `@hookform/resolvers`
- **Email Delivery:** Resend SDK

---

## 📁 Project Architecture

```
├── .env.example                  # Environment variables template
├── .env.local                    # Local environment config (Resend API key)
├── package.json                  # Dependencies & scripts
├── tsconfig.json                 # TypeScript compiler configuration
├── tailwind.config.ts            # Tailwind CSS design tokens
├── postcss.config.mjs            # PostCSS configuration
├── next.config.ts                # Next.js configuration
├── src/
│   ├── app/
│   │   ├── actions/
│   │   │   └── submitLead.ts     # Next.js Server Action with Zod & Resend integration
│   │   ├── case-studies/
│   │   │   └── page.tsx          # Case Studies, campaign metrics & ROI breakdowns
│   │   ├── globals.css           # Global Tailwind directives & dark theme styles
│   │   ├── layout.tsx            # Global metadata, layout, Navbar, and Footer
│   │   └── page.tsx              # Home (Hero, How We Work, Onboarding, Lead Capture)
│   ├── components/
│   │   ├── Footer.tsx            # Agency footer with territory terms & services
│   │   ├── LeadForm.tsx          # Multi-field contractor intake form with Framer Motion
│   │   └── Navbar.tsx            # Navigation header with mobile menu & CTA
│   └── lib/
│       ├── schema.ts             # Zod validation schema & TypeScript types
│       └── utils.ts              # Tailwind class merge helper
```

---

## 🛠️ Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```
Update `.env.local` with your Resend credentials:
```env
# Resend API Key (get yours at https://resend.com)
RESEND_API_KEY=re_your_api_key_here

# Recipient email where contractor leads should be delivered
LEAD_NOTIFICATION_EMAIL=leads@solovert.com

# Verified sender email address in Resend (default is onboarding@resend.dev during testing)
RESEND_FROM_EMAIL=Solovert Growth <onboarding@resend.dev>
```
> **Note:** If `RESEND_API_KEY` is not set or left as placeholder, the server action automatically operates in simulated dev mode, safely validating and logging leads in the server console without throwing errors.

### 3. Start Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the homepage or [http://localhost:3000/case-studies](http://localhost:3000/case-studies) to view the case studies page.

### 4. Build for Production
```bash
npm run build
npm start
```

---

## 📄 Pages & Features

### 1. `/` (Home)
- **Hero Section:** High-converting proposition tailored for loft conversion and bathroom renovation contractors, exclusivity badge, primary/secondary CTAs, and proof strip (£14.2M+ generated, £42.8k avg contract, 8.4x verified ROAS).
- **Work Ethics & How We Work:** 4 core pillars (Territory Exclusivity, Budget Pre-Qualification, 90-Second Response, End-to-End Revenue Tracking) plus comparison against shared lead directories (Bark/Checkatrade).
- **14-Day Onboarding Timeline:** Clear 4-phase roadmap from territory audit to live survey bookings and scaling.
- **Contractor Lead Capture Form:** Tailored multi-field questionnaire capturing trade specialisms, monthly revenue, target capacity, coverage postcodes, and current lead sources.

### 2. `/case-studies` (Case Studies)
- Detailed campaign performance cards for:
  - **Apex Loft Transformations** (£3,450 spend → £184,000 closed revenue, 26.6x ROAS).
  - **Vogue Bathrooms & Wetrooms** (£2,100 spend → £94,500 closed revenue, 15.0x ROAS).
  - **Skyline Loft & Extension Specialists** (£4,200 spend → £275,000 closed revenue, 32.7x ROAS).
- Step-by-step qualification flow breakdown per contractor.
- Architectural diagram of the 3-stage qualification engine.

### 3. Server-Side Lead Processing (`/src/app/actions/submitLead.ts`)
- Strict Zod validation on incoming payloads.
- Formatted responsive HTML email dispatch via Resend.
- Immediate field-level feedback, animated loading indicator, and celebratory confirmation state.
