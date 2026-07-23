import { useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  LayoutDashboard,
  Package,
  FolderTree,
  ShoppingCart,
  Users,
  Star,
  Ticket,
  Boxes,
  Settings,
  Menu,
  X,
  Bell,
  Search,
  ExternalLink,
  LogOut,
} from 'lucide-react';
import { config } from '../../config/site';
import { cn } from '../../lib/utils';
import { ScrollToTop } from '../../lib/scroll-to-top';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import type { AdminNavItem } from '../../types/admin';

const navItems: AdminNavItem[] = [
  { label: 'Dashboard', to: '/admin', icon: <LayoutDashboard className="h-4 w-4" /> },
  { label: 'Products', to: '/admin/products', icon: <Package className="h-4 w-4" /> },
  { label: 'Categories', to: '/admin/categories', icon: <FolderTree className="h-4 w-4" /> },
  { label: 'Orders', to: '/admin/orders', icon: <ShoppingCart className="h-4 w-4" /> },
  { label: 'Customers', to: '/admin/customers', icon: <Users className="h-4 w-4" /> },
  { label: 'Reviews', to: '/admin/reviews', icon: <Star className="h-4 w-4" /> },
  { label: 'Coupons', to: '/admin/coupons', icon: <Ticket className="h-4 w-4" /> },
  { label: 'Inventory', to: '/admin/inventory', icon: <Boxes className="h-4 w-4" /> },
  { label: 'Settings', to: '/admin/settings', icon: <Settings className="h-4 w-4" /> },
];

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-2 border-b border-divider px-5 py-4">
        <span className="font-display text-lg font-bold tracking-tight text-text-primary">
          {config.storeName}
        </span>
        <Badge variant="default" className="ml-1">Admin</Badge>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto p-3">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/admin'}
            onClick={onNavigate}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 rounded-btn px-3 py-2.5 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-primary text-primary-fg'
                  : 'text-text-secondary hover:bg-hover hover:text-text-primary',
              )
            }
          >
            {item.icon}
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-divider p-3">
        <Link
          to="/"
          className="flex items-center gap-3 rounded-btn px-3 py-2.5 text-sm font-medium text-text-secondary transition-colors hover:bg-hover hover:text-text-primary"
        >
          <ExternalLink className="h-4 w-4" />
          View Store
        </Link>
        <button className="flex w-full items-center gap-3 rounded-btn px-3 py-2.5 text-sm font-medium text-text-secondary transition-colors hover:bg-hover hover:text-error">
          <LogOut className="h-4 w-4" />
          Sign out
        </button>
      </div>
    </div>
  );
}

export function AdminLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="min-h-screen bg-surface">
      <ScrollToTop />

      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 border-r border-border bg-card lg:block">
        <SidebarContent />
      </aside>

      {/* Mobile sidebar */}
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
              className="absolute left-0 top-0 h-full w-[85%] max-w-xs bg-card shadow-floating"
            >
              <SidebarContent onNavigate={() => setMobileOpen(false)} />
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Main content */}
      <div className="lg:pl-64">
        {/* Top bar */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-border bg-bg/85 px-4 backdrop-blur-xl sm:px-6">
          <div className="flex items-center gap-3">
            <button
              className="rounded-btn p-2 text-text-primary transition-colors hover:bg-hover lg:hidden"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="relative hidden sm:block">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
              <input
                placeholder="Search…"
                className="h-9 w-64 rounded-btn border border-border bg-surface pl-9 pr-3 text-sm text-text-primary placeholder:text-text-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
              />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              className="relative rounded-btn p-2.5 text-text-secondary transition-colors hover:bg-hover hover:text-text-primary"
              aria-label="Notifications"
            >
              <Bell className="h-5 w-5" />
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-pill bg-error" />
            </button>
            <div className="flex items-center gap-2.5 rounded-btn border border-border bg-card px-2.5 py-1.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-pill bg-primary text-xs font-bold text-primary-fg">
                A
              </div>
              <div className="hidden text-left sm:block">
                <p className="text-xs font-medium text-text-primary">Admin User</p>
                <p className="text-[11px] text-text-muted">admin@aurelin.com</p>
              </div>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="px-4 py-6 sm:px-6 lg:px-8">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <Outlet />
          </motion.div>
        </main>
      </div>

      {/* Mobile menu close button overlay (hidden helper) */}
      <button className="hidden" aria-hidden>
        <X />
      </button>
    </div>
  );
}
