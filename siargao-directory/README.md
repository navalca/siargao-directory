# Siargao Directory

A verified business directory for Siargao Island. Every listing is manually reviewed before it appears publicly.

## Tech Stack

- **Next.js** — React framework
- **Airtable** — Database for listings (managed via a spreadsheet interface)
- **Vercel** — Hosting and deployment

---

## Setup Instructions

### Step 1: Set up Airtable

1. Log in to [airtable.com](https://airtable.com)
2. Create a new Base called **Siargao Directory**
3. Rename the default table to **Listings**
4. Add these fields to the table:

| Field Name       | Field Type      |
|------------------|-----------------|
| Name             | Single line text |
| Category         | Single select (options: Hotels & Resorts, Accredited Tour Guides) |
| Description      | Long text       |
| Address          | Single line text |
| Phone            | Phone number    |
| Email            | Email           |
| Website          | URL             |
| Facebook         | URL             |
| Price Range      | Single line text |
| License Number   | Single line text |
| Owner Name       | Single line text |
| Status           | Single select (options: Pending, Approved, Rejected) |
| Image URL        | URL             |
| Submitted At     | Date            |

5. Get your **API Key**: Go to airtable.com/account → Developer Hub → Create token with `data.records:read` and `data.records:write` permissions
6. Get your **Base ID**: Open your base, go to Help → API Documentation. The Base ID starts with `app...`

---

### Step 2: Set up environment variables

1. Copy `.env.local.example` to `.env.local`
2. Fill in your Airtable credentials:

```
AIRTABLE_API_KEY=your_key_here
AIRTABLE_BASE_ID=your_base_id_here
```

---

### Step 3: Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

### Step 4: Deploy to Vercel

1. Push this project to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/siargao-directory.git
git push -u origin main
```

2. Go to [vercel.com](https://vercel.com) → New Project → Import your GitHub repo

3. Add environment variables in Vercel:
   - `AIRTABLE_API_KEY`
   - `AIRTABLE_BASE_ID`

4. Click **Deploy**

5. Connect your domain `siargaodirectory.com` in Vercel → Project Settings → Domains

---

## How to Approve Listings

1. Open your Airtable base
2. Find submissions with **Status = Pending**
3. Review the license number and details
4. Change Status to **Approved** (appears on site) or **Rejected**

That's it. No code required to manage listings.

---

## Pages

| Page | URL | Purpose |
|------|-----|---------|
| Homepage | `/` | Trust-first landing page |
| Directory | `/directory` | Browse all verified listings |
| Apply | `/apply` | Business application form |

---

## Adding More Categories Later

1. Add the new option to the `Category` field in Airtable
2. Update `CATEGORIES` array in `pages/directory.js`
3. Add the link in `Navbar.js`
