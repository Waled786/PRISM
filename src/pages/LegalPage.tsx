import { SectionHeading } from '../components/ui/SectionHeading';
import { Card } from '../components/ui/Card';
import { Breadcrumb } from '../components/layout/Breadcrumb';

export function LegalPage({ type }: { type: 'privacy' | 'terms' }) {
  const title = type === 'privacy' ? 'Privacy Policy' : 'Terms of Service';
  const sections =
    type === 'privacy'
      ? [
          { h: 'Information We Collect', p: 'We collect information you provide directly, such as your name, email, and shipping address when you create an account or place an order. We also collect usage data to improve our services.' },
          { h: 'How We Use Your Information', p: 'We use your information to process orders, communicate with you, personalize your experience, and improve our products and services.' },
          { h: 'Data Security', p: 'We employ industry-standard encryption and security measures to protect your personal information. We never sell your data to third parties.' },
          { h: 'Your Rights', p: 'You have the right to access, correct, or delete your personal data. Contact us at support@aurelin.com to exercise these rights.' },
          { h: 'Cookies', p: 'We use essential cookies for site functionality and optional analytics cookies to understand how you use our site. You can manage preferences in your browser settings.' },
        ]
      : [
          { h: 'Acceptance of Terms', p: 'By accessing and using the Aurelin website, you accept and agree to be bound by these Terms of Service.' },
          { h: 'Products and Pricing', p: 'All products are subject to availability. We reserve the right to modify or discontinue products without notice. Prices are listed in USD and may change at any time.' },
          { h: 'Orders', p: 'Placing an order constitutes an offer to purchase. We reserve the right to refuse or cancel any order. Payment must be received before shipment.' },
          { h: 'Returns', p: 'We offer 30-day free returns on unworn items in original condition. Certain items may be non-returnable — these will be clearly marked.' },
          { h: 'Limitation of Liability', p: 'Aurelin is not liable for indirect, incidental, or consequential damages arising from the use of our products or website.' },
        ];

  return (
    <div className="container-page py-8 lg:py-12">
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: title }]} />
      <div className="mx-auto max-w-3xl py-8">
        <SectionHeading eyebrow="Legal" title={title} className="mb-10" />
        <Card className="space-y-6 p-8">
          {sections.map((s) => (
            <div key={s.h}>
              <h2 className="font-display text-lg font-semibold text-text-primary">{s.h}</h2>
              <p className="mt-2 text-sm text-text-secondary leading-relaxed">{s.p}</p>
            </div>
          ))}
          <p className="border-t border-divider pt-4 text-xs text-text-muted">
            Last updated: {new Date().toLocaleDateString()}
          </p>
        </Card>
      </div>
    </div>
  );
}
