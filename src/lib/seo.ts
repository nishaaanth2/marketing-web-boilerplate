import { Metadata } from 'next'

const siteConfig = {
  name: 'Marketing Web', // NTODO: Change to your company/project name
  description: 'A modern marketing website with blog functionality', // NTODO: Update with your site description
  url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  ogImage: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/og-image.jpg`, // NTODO: Add your OG image
  links: {
    twitter: 'https://twitter.com/yourhandle', // NTODO: Update with your Twitter handle
    github: 'https://github.com/yourusername', // NTODO: Update with your GitHub username
  },
}

export const defaultMetadata: Metadata = {
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: ['marketing', 'blog', 'nextjs', 'tailwind', 'typescript'], // NTODO: Update with your relevant keywords
  authors: [
    {
      name: 'Your Name', // NTODO: Update with your name
      url: siteConfig.links.github,
    },
  ],
  creator: 'Your Name', // NTODO: Update with your name
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteConfig.url,
    title: siteConfig.name,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.name,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
    creator: '@yourhandle',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code', // NTODO: Add your Google Search Console verification code
  },
}
