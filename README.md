# Marketing Web <!-- NTODO: Update with your project name -->

A modern marketing website with blog functionality built with Next.js 14, Tailwind CSS, and the latest web technologies. <!-- NTODO: Update with your project description -->

## Features

- ⚡ **Next.js 14** with App Router
- 🎨 **Tailwind CSS** + **shadcn/ui** components
- 📝 **Contentlayer** for MDX blog posts
- 📧 **Resend** for newsletter functionality
- 🗄️ **PostgreSQL** + **Prisma** for data storage
- 🔍 **SEO optimized** with next-seo and sitemap
- 📊 **Analytics** with Vercel Analytics and PostHog
- ✨ **Framer Motion** animations
- 🚀 **Vercel** ready for deployment

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS + shadcn/ui
- **Content**: Contentlayer (MDX)
- **Database**: PostgreSQL + Prisma
- **Email**: Resend
- **Analytics**: Vercel Analytics + PostHog
- **SEO**: next-seo + next-sitemap
- **Animations**: Framer Motion
- **Deployment**: Vercel

## Getting Started

### Prerequisites

- Node.js 18+ 
- PostgreSQL database
- Resend API key (for newsletter)
- PostHog key (for analytics)

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url> <!-- NTODO: Update with your repository URL -->
cd marketing-web <!-- NTODO: Update with your project directory name -->
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp env.example .env.local
```

4. Configure your environment variables in `.env.local`:
```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/marketing_web?schema=public"

# Resend API
RESEND_API_KEY="your_resend_api_key_here"

# PostHog
NEXT_PUBLIC_POSTHOG_KEY="your_posthog_key_here"
NEXT_PUBLIC_POSTHOG_HOST="https://app.posthog.com"

# Site URL
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
```

5. Set up the database:
```bash
npm run db:generate
npm run db:push
```

6. Start the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

```
marketing-web/
├── content/
│   └── blog/                 # MDX blog posts
├── prisma/
│   └── schema.prisma         # Database schema
├── src/
│   ├── app/                  # Next.js App Router pages
│   │   ├── api/              # API routes
│   │   ├── blog/             # Blog pages
│   │   ├── about/            # About page
│   │   ├── contact/          # Contact page
│   │   └── layout.tsx        # Root layout
│   ├── components/           # React components
│   │   ├── ui/               # shadcn/ui components
│   │   ├── header.tsx        # Site header
│   │   ├── footer.tsx        # Site footer
│   │   └── newsletter-signup.tsx
│   └── lib/                  # Utility functions
│       ├── db.ts             # Database client
│       ├── resend.ts         # Email client
│       ├── posthog.ts        # Analytics
│       └── seo.ts            # SEO configuration
├── contentlayer.config.ts    # Contentlayer configuration
├── next.config.js            # Next.js configuration
└── tailwind.config.js        # Tailwind configuration
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run db:generate` - Generate Prisma client
- `npm run db:push` - Push schema to database
- `npm run db:migrate` - Run database migrations
- `npm run db:studio` - Open Prisma Studio

## Blog Posts

Blog posts are written in MDX format and stored in the `content/blog/` directory. Each post should include frontmatter with:

```yaml
---
title: "Post Title"
description: "Post description"
date: "2024-01-15"
author: "Author Name"
tags: ["tag1", "tag2"]
featured: true
image: "https://example.com/image.jpg"
---
```

## Newsletter

The newsletter functionality uses Resend for email delivery and stores subscribers in PostgreSQL. To set up:

1. Create a Resend account and get your API key
2. Add the API key to your environment variables
3. Update the sender email in the API routes

## Analytics

The site includes both Vercel Analytics and PostHog for comprehensive analytics:

- **Vercel Analytics**: Automatic performance and usage metrics
- **PostHog**: Advanced analytics, feature flags, and user tracking

## SEO

The site is fully optimized for SEO with:

- Dynamic meta tags
- Open Graph tags
- Twitter Card tags
- XML sitemap generation
- Robots.txt
- Structured data

## Deployment

The site is optimized for deployment on Vercel:

1. Connect your GitHub repository to Vercel
2. Set up environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

## Customization

### Styling
- Modify `src/app/globals.css` for global styles
- Update `tailwind.config.js` for theme customization
- Add new components in `src/components/`

### Content
- Add new blog posts in `content/blog/`
- Update site metadata in `src/lib/seo.ts`
- Modify pages in `src/app/`

### Database
- Update schema in `prisma/schema.prisma`
- Run migrations with `npm run db:migrate`

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is licensed under the MIT License.