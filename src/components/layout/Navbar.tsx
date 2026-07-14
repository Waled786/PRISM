import { Link, NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  ShoppingBag,
  Heart,
  User,
  Menu,
  X,
  ChevronDown,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { config } from '../../config/site';
import { useCart } from '../../context/cart-context';
import { useWishlist } from '../../context/wishlist-context';
import { useToast } from '../../context/toast-context';
import { cn } from '../../lib/utils';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const { count } = useCart();
  const { count: wishCount } = useWishlist();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/products?search=${encodeURIComponent(query.trim())}`);
      setSearchOpen(false);
      setMobileOpen(false);
      setQuery('');
    }
  };

  return (
    <>
      <header
        className={cn(
          'sticky top-0 z-50 w-full transition-all duration-350 ease-spring',
          scrolled
            ? 'border-b border-border bg-bg/85 backdrop-blur-xl shadow-light'
            : 'border-b border-transparent bg-bg',
        )}
      >
        <nav className="container-page flex h-16 items-center justify-between gap-4 lg:h-18">
          {/* Left: mobile menu + logo */}
          <div className="flex items-center gap-2">
            <button
              className="rounded-btn p-2 text-text-primary transition-colors hover:bg-hover lg:hidden"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <Link to="/" className="flex items-center gap-2">
              <span className="font-display text-xl font-bold tracking-tight text-text-primary">
                {config.storeName}
              </span>
              <span className="hidden text-xs font-medium text-text-muted sm:inline">/ {config.tagline}</span>
            </Link>
          </div>

          {/* Center: desktop nav */}
          <div className="hidden items-center gap-1 lg:flex">
            {config.nav.map((item) => (
              <NavLink
                key={item.label}
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    'relative rounded-btn px-3 py-2 text-sm font-medium transition-colors duration-200',
                    isActive ? 'text-text-primary' : 'text-text-secondary hover:text-text-primary',
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          {/* Right: actions */}
          <div className="flex items-center gap-1">
            <button
              onClick={() => setSearchOpen((s) => !s)}
              className="rounded-btn p-2.5 text-text-secondary transition-colors hover:bg-hover hover:text-text-primary"
              aria-label="Search"
            >
              <Search className="h-5 w-5" />
            </button>
            <Link
              to="/wishlist"
              className="relative rounded-btn p-2.5 text-text-secondary transition-colors hover:bg-hover hover:text-text-primary"
              aria-label="Wishlist"
            >
              <Heart className="h-5 w-5" />
              {wishCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-pill bg-secondary text-[10px] font-bold text-secondary-fg">
                  {wishCount}
                </span>
              )}
            </Link>
            <Link
              to="/account"
              className="hidden rounded-btn p-2.5 text-text-secondary transition-colors hover:bg-hover hover:text-text-primary sm:block"
              aria-label="Account"
            >
              <User className="h-5 w-5" />
            </Link>
            <Link
              to="/cart"
              className="relative rounded-btn p-2.5 text-text-secondary transition-colors hover:bg-hover hover:text-text-primary"
              aria-label="Cart"
            >
              <ShoppingBag className="h-5 w-5" />
              {count > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-pill bg-primary text-[10px] font-bold text-primary-fg">
                  {count}
                </span>
              )}
            </Link>
          </div>
        </nav>

        {/* Search bar */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-divider bg-bg"
            >
              <form onSubmit={submitSearch} className="container-page flex items-center gap-3 py-4">
                <Search className="h-5 w-5 text-text-muted" />
                <input
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search products, brands, categories…"
                  className="flex-1 bg-transparent text-base text-text-primary placeholder:text-text-muted focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  className="rounded-btn p-1.5 text-text-muted hover:bg-hover hover:text-text-primary"
                >
                  <X className="h-5 w-5" />
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-[60] lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="absolute left-0 top-0 h-full w-[85%] max-w-sm bg-bg shadow-floating"
            >
              <div className="flex items-center justify-between border-b border-divider px-5 py-4">
                <span className="font-display text-lg font-bold">{config.storeName}</span>
                <button onClick={() => setMobileOpen(false)} className="rounded-btn p-1.5 text-text-muted hover:bg-hover">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="flex flex-col p-4">
                {config.nav.map((item) => (
                  <Link
                    key={item.label}
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between rounded-btn px-3 py-3 text-base font-medium text-text-primary transition-colors hover:bg-hover"
                  >
                    {item.label}
                    <ChevronDown className="h-4 w-4 -rotate-90 text-text-muted" />
                  </Link>
                ))}
                <div className="my-3 h-px bg-divider" />
                <Link to="/account" onClick={() => setMobileOpen(false)} className="rounded-btn px-3 py-3 text-base font-medium text-text-primary hover:bg-hover">
                  Account
                </Link>
                <Link to="/wishlist" onClick={() => setMobileOpen(false)} className="flex items-center justify-between rounded-btn px-3 py-3 text-base font-medium text-text-primary hover:bg-hover">
                  Wishlist
                  {wishCount > 0 && <Badge variant="secondary">{wishCount}</Badge>}
                </Link>
                <Link to="/cart" onClick={() => setMobileOpen(false)} className="flex items-center justify-between rounded-btn px-3 py-3 text-base font-medium text-text-primary hover:bg-hover">
                  Cart
                  {count > 0 && <Badge>{count}</Badge>}
                </Link>
              </div>
              <div className="mt-auto p-4">
                <Button className="w-full" onClick={() => { setMobileOpen(false); navigate('/account'); }}>
                  Sign In
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
