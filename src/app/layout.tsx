// NTODO: This is a boilerplate marketing website. Search for "NTODO" comments throughout the codebase to find all customization points.
// Key areas to customize:
// 1. Company/brand information (name, description, contact details)
// 2. Content (hero text, features, team, values, blog posts)
// 3. Styling (colors, fonts, layout adjustments)
// 4. Configuration (environment variables, API keys, domain settings)
// 5. SEO metadata and social media links

import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Providers } from '@/components/providers'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { ScrollToTop } from '@/components/scroll-to-top'
import { defaultMetadata } from '@/lib/seo'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = defaultMetadata

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <Providers>
          <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-1">
              {children}
            </main>
            <Footer />
            <ScrollToTop />
          </div>
        </Providers>
      </body>
    </html>
  )
}