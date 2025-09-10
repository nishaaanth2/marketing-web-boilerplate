import Link from 'next/link'
import { NewsletterSignup } from '@/components/newsletter-signup'

export function Footer() {
  return (
    <footer className="bg-muted/50">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold mb-4">Marketing Web {/* NTODO: Change to your company/project name */}</h3>
            <p className="text-muted-foreground mb-6 max-w-md">
              A modern marketing website with blog functionality built with Next.js, 
              Tailwind CSS, and the latest web technologies. {/* NTODO: Update with your company description */}
            </p>
            <NewsletterSignup variant="footer" />
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2">
              <li><Link href="/" className="text-muted-foreground hover:text-foreground transition-colors">Home</Link></li>
              <li><Link href="/about" className="text-muted-foreground hover:text-foreground transition-colors">About</Link></li>
              <li><Link href="/blog" className="text-muted-foreground hover:text-foreground transition-colors">Blog</Link></li>
              <li><Link href="/contact" className="text-muted-foreground hover:text-foreground transition-colors">Contact</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Connect</h4>
            <ul className="space-y-2">
              <li><Link href="https://twitter.com" className="text-muted-foreground hover:text-foreground transition-colors" target="_blank" rel="noopener noreferrer">Twitter</Link></li> {/* NTODO: Update with your social media links */}
              <li><Link href="https://github.com" className="text-muted-foreground hover:text-foreground transition-colors" target="_blank" rel="noopener noreferrer">GitHub</Link></li>
              <li><Link href="https://linkedin.com" className="text-muted-foreground hover:text-foreground transition-colors" target="_blank" rel="noopener noreferrer">LinkedIn</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-border mt-12 pt-8 text-center text-muted-foreground">
          <p>&copy; 2024 Marketing Web. All rights reserved.</p> {/* NTODO: Update copyright text and year */}
        </div>
      </div>
    </footer>
  )
}
