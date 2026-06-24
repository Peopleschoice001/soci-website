# 🌱 Seeds for Change Initiative (SOCI) — Website

**Protection. Hope. Development.**

A full-stack NGO website with public site + admin CMS, built with React + Vite + Supabase.

---

## 📁 Project Structure

```
soci-website/
├── public-site/        ← Public website (visitors see this)
├── admin/              ← Admin dashboard (content management)
├── supabase/
│   └── schema.sql      ← Run this in Supabase SQL Editor first
└── package.json        ← Root scripts for running both apps
```

---

## ⚡ Quick Start (Local Development)

### 1. Set up Supabase
1. Go to [supabase.com](https://supabase.com) → create a new project
2. Open **SQL Editor** → paste the entire contents of `supabase/schema.sql` → Run
3. Go to **Settings → API** → copy your **Project URL** and **anon/public key**

### 2. Configure Environment Variables

Edit `public-site/.env`:
```
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
VITE_ADMIN_URL=http://localhost:5174/
```

Edit `admin/.env`:
```
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
VITE_PUBLIC_SITE_URL=http://localhost:5173
```

> ⚠️ The URL must look like `https://xxxxx.supabase.co` — NOT ending with `/rest/v1/`

### 3. Install Dependencies

From the **root folder**:
```bash
cd public-site && npm install && cd ..
cd admin && npm install && cd ..
```

### 4. Run Locally

From the **root folder**:

**Public site** (runs on http://localhost:5173):
```bash
npm run dev:site
```

**Admin dashboard** (runs on http://localhost:5174):
```bash
npm run dev:admin
```

> If PowerShell blocks npm, use `cmd` first, then run the command.

### 5. Create Admin User
1. Go to your Supabase project → **Authentication → Users → Add user**
2. Enter email and password for the admin
3. Use those credentials to log in at http://localhost:5174

---

## 🚀 Deploy to Vercel

Deploy **each app separately** as two Vercel projects.

---

### Deploy Public Site

1. Go to [vercel.com](https://vercel.com) → **Add New Project**
2. Import your Git repository
3. Set **Root Directory** → `public-site`
4. **Build Command**: `npm run build`
5. **Output Directory**: `dist`
6. **Framework Preset**: Vite
7. Add **Environment Variables**:
   - `VITE_SUPABASE_URL` = `https://your-project-id.supabase.co`
   - `VITE_SUPABASE_ANON_KEY` = `your-anon-key`
   - `VITE_ADMIN_URL` = _(URL of your deployed admin dashboard, e.g. `https://soci-admin.vercel.app/`)_
8. Click **Deploy**

---

### Deploy Admin Dashboard

1. Go to Vercel → **Add New Project** (same repo, new project)
2. Set **Root Directory** → `admin`
3. **Build Command**: `npm run build`
4. **Output Directory**: `dist`
5. **Framework Preset**: Vite
6. Add **Environment Variables**:
   - `VITE_SUPABASE_URL` = `https://your-project-id.supabase.co`
   - `VITE_SUPABASE_ANON_KEY` = `your-anon-key`
   - `VITE_PUBLIC_SITE_URL` = _(URL of your deployed public site, e.g. `https://soci.vercel.app`)_
7. Click **Deploy**

---

### After Both Apps Are Deployed

Go back to your **public-site Vercel project**:
- Settings → Environment Variables
- Update `VITE_ADMIN_URL` to the actual deployed admin URL
- Redeploy

---

## 🎨 Brand Colors
- **Primary**: Sky Blue `#0EA5E9`
- **Dark Blue**: `#0369A1` / `#0c4a6e`
- **Accent Gold**: `#F59E0B`
- **White** & **Light Blue** backgrounds

## 📞 Contact Details
- **WhatsApp**: +232 76 658882
- **Email**: contact@seedsforchange.org.sl
- **Facebook**: https://www.facebook.com/share/19GDofuKcD/
- **Instagram**: https://www.instagram.com/soci73079

## ✅ Button Behaviour
| Button Text | Action |
|---|---|
| Donate Now / Make a Donation / Support Our Mission | Opens WhatsApp: "I want to make a donation" |
| Volunteer / Join as Volunteer / Get Involved | Opens WhatsApp: "I want to get involved" |
| Apply for Membership / Become a Member | Opens WhatsApp: "I want to get involved" |
| Partner with SOCI / Start a Partnership | Opens WhatsApp: "I want to partner with your organization" |
| Admin | Opens admin login in new tab |
| Facebook | Opens SOCI Facebook page |
| Instagram | Opens SOCI Instagram page |

## 🗄️ Database Tables (Supabase)
- `site_settings` — Hero text, contact info, social handles
- `impact_stats` — Animated counter numbers
- `programs` — Program area cards
- `team_members` — Staff/founder profiles
- `news_articles` — Blog posts and news
- `testimonials` — Quotes from beneficiaries
- `partners` — Partner organisations
- `gallery_images` — Photo gallery
