import { Mail, MapPin, Phone, Send } from 'lucide-react';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Breadcrumb } from '../components/layout/Breadcrumb';
import { useToast } from '../context/toast-context';

export function ContactPage() {
  const { toast } = useToast();
  return (
    <div className="container-page py-8 lg:py-12">
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Contact' }]} />
      <div className="mx-auto max-w-4xl py-8">
        <SectionHeading
          eyebrow="Get in touch"
          title="Contact us"
          subtitle="Questions, feedback, or just want to say hello? We'd love to hear from you."
          align="center"
          className="mb-12"
        />
        <div className="grid gap-8 md:grid-cols-2">
          <div className="space-y-4">
            {[
              { icon: Mail, label: 'Email', value: 'support@aurelin.com' },
              { icon: Phone, label: 'Phone', value: '+1 (555) 012-3456' },
              { icon: MapPin, label: 'Studio', value: '123 Market Street, San Francisco, CA' },
            ].map((c) => (
              <Card key={c.label} className="flex items-center gap-4 p-5">
                <div className="flex h-11 w-11 items-center justify-center rounded-btn bg-surface">
                  <c.icon className="h-5 w-5 text-secondary" />
                </div>
                <div>
                  <p className="text-sm font-medium text-text-primary">{c.label}</p>
                  <p className="text-sm text-text-secondary">{c.value}</p>
                </div>
              </Card>
            ))}
          </div>
          <Card className="p-6">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                toast("Message sent — we'll respond within 24 hours", 'success');
              }}
              className="space-y-4"
            >
              <Input label="Name" placeholder="Your name" />
              <Input label="Email" type="email" placeholder="you@example.com" />
              <div>
                <label className="mb-1.5 block text-sm font-medium text-text-secondary">Message</label>
                <textarea
                  rows={4}
                  placeholder="How can we help?"
                  className="w-full rounded-btn border border-border bg-surface px-4 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
                />
              </div>
              <Button type="submit" className="w-full">
                Send message <Send className="h-4 w-4" />
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </div>
  );
}
