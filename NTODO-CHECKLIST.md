# NTODO Customization Checklist

This file lists all the places you need to customize when using this marketing website boilerplate. Search for "NTODO" comments in the codebase to find each item.

## 🏢 Company/Brand Information

### Basic Information
- [ ] **Company Name**: Update in `src/lib/seo.ts`, `src/components/header.tsx`, `src/components/footer.tsx`
- [ ] **Site Description**: Update in `src/lib/seo.ts`
- [ ] **Company Description**: Update in `src/components/footer.tsx` and `src/app/about/page.tsx`

### Contact Information
- [ ] **Email Address**: Update in `src/app/contact/page.tsx` and newsletter API
- [ ] **Phone Number**: Update in `src/app/contact/page.tsx`
- [ ] **Office Address**: Update in `src/app/contact/page.tsx`
- [ ] **Business Hours**: Update in `src/app/contact/page.tsx`

### Social Media
- [ ] **Twitter Handle**: Update in `src/lib/seo.ts` and `src/components/footer.tsx`
- [ ] **GitHub Username**: Update in `src/lib/seo.ts` and `src/components/footer.tsx`
- [ ] **LinkedIn Profile**: Update in `src/components/footer.tsx`

## 📝 Content Customization

### Home Page
- [ ] **Hero Badge Text**: Update in `src/app/page.tsx`
- [ ] **Hero Headline**: Update in `src/app/page.tsx`
- [ ] **Hero Description**: Update in `src/app/page.tsx`
- [ ] **CTA Button Text/Links**: Update in `src/app/page.tsx`
- [ ] **Features Section**: Update features array in `src/app/page.tsx`
- [ ] **Stats Section**: Update stats array in `src/app/page.tsx`

### About Page
- [ ] **Company Story**: Update in `src/app/about/page.tsx`
- [ ] **Team Members**: Update team array in `src/app/about/page.tsx`
- [ ] **Company Values**: Update values array in `src/app/about/page.tsx`

### Navigation
- [ ] **Navigation Items**: Update navigation array in `src/components/header.tsx`

## 🎨 Visual Customization

### Branding
- [ ] **Logo**: Add your logo to `public/` directory and update references
- [ ] **Favicon**: Replace `src/app/favicon.ico`
- [ ] **OG Image**: Add `public/og-image.jpg` for social sharing

### Colors & Styling
- [ ] **Primary Colors**: Update CSS variables in `src/app/globals.css`
- [ ] **Brand Colors**: Update gradient colors in hero sections
- [ ] **Font**: Consider changing font in `src/app/layout.tsx`

## ⚙️ Configuration

### Environment Variables
- [ ] **Database URL**: Update in `.env.local` (copy from `env.example`)
- [ ] **Resend API Key**: Get from https://resend.com and add to `.env.local`
- [ ] **PostHog Key**: Get from https://posthog.com and add to `.env.local`
- [ ] **Site URL**: Update production URL in `.env.local`

### SEO & Analytics
- [ ] **Google Verification**: Add Google Search Console verification code
- [ ] **Keywords**: Update SEO keywords in `src/lib/seo.ts`
- [ ] **Author Information**: Update author details in `src/lib/seo.ts`

### Email Configuration
- [ ] **Newsletter Domain**: Update sender email in newsletter API
- [ ] **Welcome Email**: Customize email template in newsletter API
- [ ] **Email Subject**: Update welcome email subject

## 📚 Content Management

### Blog Posts
- [ ] **Sample Posts**: Replace sample blog posts in `content/blog/`
- [ ] **Author Information**: Update author details in blog post frontmatter
- [ ] **Blog Images**: Add your own featured images

### Database
- [ ] **Database Setup**: Run `npm run db:generate` and `npm run db:push`
- [ ] **Schema Updates**: Modify `prisma/schema.prisma` if needed

## 🚀 Deployment

### Vercel Deployment
- [ ] **Environment Variables**: Add all env vars to Vercel dashboard
- [ ] **Domain Configuration**: Set up custom domain
- [ ] **Build Settings**: Verify build settings in Vercel

### Domain & DNS
- [ ] **Custom Domain**: Update DNS settings
- [ ] **SSL Certificate**: Ensure HTTPS is enabled

## 📋 Additional Customization

### Legal Pages
- [ ] **Privacy Policy**: Add privacy policy page
- [ ] **Terms of Service**: Add terms of service page
- [ ] **Cookie Policy**: Add cookie policy if needed

### Analytics & Tracking
- [ ] **Google Analytics**: Add GA4 tracking code
- [ ] **PostHog Events**: Set up custom event tracking
- [ ] **Conversion Tracking**: Add conversion tracking pixels

### Performance
- [ ] **Image Optimization**: Optimize all images
- [ ] **Bundle Analysis**: Run bundle analyzer and optimize
- [ ] **Lighthouse Audit**: Run performance audit

## 🔍 Testing

### Functionality Testing
- [ ] **Newsletter Signup**: Test newsletter subscription
- [ ] **Contact Form**: Test contact form submission
- [ ] **Blog Navigation**: Test all blog post links
- [ ] **Mobile Responsiveness**: Test on various devices

### SEO Testing
- [ ] **Meta Tags**: Verify all pages have proper meta tags
- [ ] **Sitemap**: Check sitemap generation
- [ ] **Schema Markup**: Add structured data if needed

---

## Quick Start Commands

```bash
# 1. Copy environment variables
cp env.example .env.local

# 2. Install dependencies
npm install

# 3. Set up database
npm run db:generate
npm run db:push

# 4. Start development server
npm run dev

# 5. Build for production
npm run build
```

Remember to search for "NTODO" in your codebase to find all customization points!
