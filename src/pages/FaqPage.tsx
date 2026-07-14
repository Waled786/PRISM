import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Card } from '../components/ui/Card';
import { Breadcrumb } from '../components/layout/Breadcrumb';
import { cn } from '../lib/utils';

const faqs = [
  {
    q: 'How long does shipping take?',
    a: 'Standard shipping takes 5–7 business days. Express is 2–3 days, and overnight arrives the next business day. All orders ship from our San Francisco warehouse.',
  },
  {
    q: 'What is your return policy?',
    a: 'We offer free 30-day returns on all unworn items in their original condition. Simply start a return from your account page and we\'ll send you a prepaid label.',
  },
  {
    q: 'Do you ship internationally?',
    a: 'Yes, we ship to over 40 countries. International shipping costs and delivery times vary by destination. Duties and taxes may apply.',
  },
  {
    q: 'How do I care for my items?',
    a: 'Each product comes with a specific care guide. In general, we recommend gentle washing, air drying, and storing items properly to extend their life.',
  },
  {
    q: 'Are your materials sustainably sourced?',
    a: 'We are committed to responsible sourcing. We use organic, recycled, and certified materials wherever possible, and partner with suppliers who meet our ethical standards.',
  },
  {
    q: 'Do you offer a warranty?',
    a: 'Yes, every Aurelin product comes with a 2-year quality guarantee covering manufacturing defects. If something isn\'t right, we\'ll make it right.',
  },
];

export function FaqPage() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="container-page py-8 lg:py-12">
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'FAQ' }]} />
      <div className="mx-auto max-w-3xl py-8">
        <SectionHeading
          eyebrow="Help center"
          title="Frequently asked questions"
          subtitle="Everything you need to know about shopping, shipping, and returns."
          align="center"
          className="mb-12"
        />
        <div className="space-y-3">
          {faqs.map((item, i) => (
            <Card key={i} className="overflow-hidden">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between gap-4 p-5 text-left"
              >
                <span className="text-sm font-medium text-text-primary">{item.q}</span>
                <ChevronDown
                  className={cn(
                    'h-4 w-4 shrink-0 text-text-muted transition-transform duration-250',
                    open === i && 'rotate-180',
                  )}
                />
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="px-5 pb-5 text-sm text-text-secondary leading-relaxed">{item.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
