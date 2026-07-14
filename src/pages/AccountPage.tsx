import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Package, User, MapPin, LogOut, ChevronRight } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Breadcrumb } from '../components/layout/Breadcrumb';
import { formatPrice } from '../lib/utils';
import { cn } from '../lib/utils';

const mockOrders = [
  { id: 'AUR-9F2K4', date: '2025-09-20', status: 'Delivered', total: 316, items: 3 },
  { id: 'AUR-7H1L2', date: '2025-08-15', status: 'Delivered', total: 148, items: 1 },
  { id: 'AUR-5J3M8', date: '2025-07-02', status: 'Shipped', total: 210, items: 2 },
];

const tabs = [
  { id: 'orders', label: 'Orders', icon: Package },
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'addresses', label: 'Addresses', icon: MapPin },
];

export function AccountPage() {
  const [tab, setTab] = useState('orders');

  return (
    <div className="container-page py-8 lg:py-12">
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Account' }]} />
      <div className="mb-8 mt-4">
        <h1 className="font-display text-h1 font-bold text-text-primary">My Account</h1>
        <p className="mt-1 text-text-secondary">Welcome back, Jordan.</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-4">
        {/* Sidebar */}
        <aside className="lg:col-span-1">
          <Card className="p-4">
            <div className="flex items-center gap-3 border-b border-divider pb-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-pill bg-primary text-primary-fg font-display font-bold">
                J
              </div>
              <div>
                <p className="text-sm font-medium text-text-primary">Jordan Miller</p>
                <p className="text-xs text-text-muted">jordan@example.com</p>
              </div>
            </div>
            <nav className="mt-2 space-y-1">
              {tabs.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id)}
                  className={cn(
                    'flex w-full items-center gap-3 rounded-btn px-3 py-2.5 text-sm font-medium transition-colors',
                    tab === t.id ? 'bg-primary text-primary-fg' : 'text-text-secondary hover:bg-hover',
                  )}
                >
                  <t.icon className="h-4 w-4" />
                  {t.label}
                </button>
              ))}
              <button className="flex w-full items-center gap-3 rounded-btn px-3 py-2.5 text-sm font-medium text-text-secondary transition-colors hover:bg-hover hover:text-error">
                <LogOut className="h-4 w-4" />
                Sign out
              </button>
            </nav>
          </Card>
        </aside>

        {/* Content */}
        <div className="lg:col-span-3">
          {tab === 'orders' && (
            <div className="space-y-4">
              {mockOrders.map((order) => (
                <Card key={order.id} className="p-5">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-sm font-semibold text-text-primary">{order.id}</span>
                        <Badge variant={order.status === 'Delivered' ? 'success' : 'info'}>{order.status}</Badge>
                      </div>
                      <p className="mt-1 text-xs text-text-muted">
                        Placed on {new Date(order.date).toLocaleDateString()} · {order.items} items
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-text-primary">{formatPrice(order.total)}</p>
                      <Link
                        to="/account"
                        className="mt-1 flex items-center gap-0.5 text-xs text-text-secondary hover:text-text-primary"
                      >
                        Track order <ChevronRight className="h-3 w-3" />
                      </Link>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
          {tab === 'profile' && (
            <Card className="max-w-lg p-6">
              <h2 className="mb-4 font-display text-lg font-semibold">Profile Information</h2>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-text-secondary">Full name</label>
                  <p className="mt-1 text-sm text-text-primary">Jordan Miller</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-text-secondary">Email</label>
                  <p className="mt-1 text-sm text-text-primary">jordan@example.com</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-text-secondary">Phone</label>
                  <p className="mt-1 text-sm text-text-primary">+1 (555) 012-3456</p>
                </div>
                <Button variant="outline">Edit profile</Button>
              </div>
            </Card>
          )}
          {tab === 'addresses' && (
            <Card className="p-6">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-semibold">Saved Addresses</h2>
                <Button variant="outline" size="sm">Add address</Button>
              </div>
              <div className="mt-4 rounded-card border border-border p-4">
                <p className="text-sm font-medium text-text-primary">Jordan Miller</p>
                <p className="mt-1 text-sm text-text-secondary">
                  123 Market Street, Apt 4B<br />
                  San Francisco, CA 94103<br />
                  United States
                </p>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
