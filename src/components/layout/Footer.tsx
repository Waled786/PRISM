import { Link } from 'react-router-dom';
import { Twitter, Instagram, Github, ArrowRight } from 'lucide-react';
import { config } from '../../config/site';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';

const footerLinks = {
  Shop: [
    { label: 'New Arrivals', to: '/products?filter=new' },
    { label: 'Best Sellers', to: '/products?filter=bestseller' },
    { label: 'On Sale', to: '/products?filter=sale' },
    { label: 'All Products', to: '/products' },
  ],
  Company: [
    { label: 'About Us', to: '/about' },
    { label: 'Contact', to: '/contact' },
    { label: 'Blog', to: '/blog' },
    { label: 'Careers', to: '/about' },
  ],
  Support: [
    { label: 'FAQ', to: '/faq' },
    { label: 'Shipping & Returns', to: '/faq' },
    { label: 'Track Order', to: '/account' },
    { label: 'Size Guide', to: '/faq' },
  ],
  Legal: [
    { label: 'Privacy Policy', to: '/privacy' },
    { label: 'Terms of Service', to: '/terms' },
    { label: 'Accessibility', to: '/privacy' },
    { label: 'Cookies', to: '/privacy' },
  ],
};

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-surface">
      {/* Newsletter */}
      <div className="container-page py-16">
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 text-center">
          <h3 className="font-display text-h3 font-bold text-text-primary">
            Join the list
          </h3>
          <p className="text-text-secondary">
            Be first to know about new arrivals, private sales, and stories from the studio.
          </p>
          <form
            className="mt-2 flex w-full flex-col gap-3 sm:flex-row"
            onSubmit={(e) => e.preventDefault()}
          >
            <Input type="email" placeholder="Enter your email" className="flex-1" aria-label="Email" />
            <Button type="submit" size="lg" className="sm:w-auto">
              Subscribe <ArrowRight className="h-4 w-4" />
            </Button>
          </form>
          <p className="text-xs text-text-muted">By subscribing you agree to our Privacy Policy.</p>
        </div>
      </div>

      {/* Links */}
      <div className="border-t border-divider">
        <div className="container-page grid grid-cols-2 gap-8 py-14 md:grid-cols-4 lg:grid-cols-5">
          <div className="col-span-2 lg:col-span-1">
            <Link to="/" className="font-display text-xl font-bold tracking-tight">
              {config.storeName}
            </Link>
            <p className="mt-3 max-w-xs text-sm text-text-secondary">
              Thoughtfully designed essentials, made to last. {config.tagline}.
            </p>
          </div>
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="mb-4 text-sm font-semibold text-text-primary">{heading}</h4>
              <ul className="space-y-2.5">
                {links.map((l) => (
                  <li key={l.label}>
                    <Link
                      to={l.to}
                      className="text-sm text-text-secondary transition-colors hover:text-text-primary"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-divider">
        <div className="container-page flex flex-col items-center justify-between gap-4 py-6 sm:flex-row">
          <p className="text-xs text-text-muted">
            © {new Date().getFullYear()} {config.storeName}. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a href={config.social.twitter} target="_blank" rel="noreferrer" className="text-text-muted transition-colors hover:text-text-primary" aria-label="Twitter">
              <Twitter className="h-5 w-5" />
            </a>
            <a href={config.social.instagram} target="_blank" rel="noreferrer" className="text-text-muted transition-colors hover:text-text-primary" aria-label="Instagram">
              <Instagram className="h-5 w-5" />
            </a>
            <a href={config.social.github} target="_blank" rel="noreferrer" className="text-text-muted transition-colors hover:text-text-primary" aria-label="GitHub">
              <Github className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
