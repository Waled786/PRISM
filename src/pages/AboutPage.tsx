import { motion } from 'framer-motion';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Card } from '../components/ui/Card';
import { Breadcrumb } from '../components/layout/Breadcrumb';

const values = [
  { title: 'Considered Design', desc: 'Every detail is intentional. We design for longevity, not trends.' },
  { title: 'Responsible Sourcing', desc: 'We partner with suppliers who share our commitment to people and planet.' },
  { title: 'Made to Last', desc: 'Premium materials and time-honored techniques. Built to outlast.' },
  { title: 'Radical Transparency', desc: 'Fair pricing, honest communication, and no greenwashing.' },
];

export function AboutPage() {
  return (
    <div className="container-page py-8 lg:py-12">
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'About' }]} />

      <section className="py-12">
        <SectionHeading
          eyebrow="Our story"
          title="Fewer, better things."
          subtitle="Aurelin was founded on a simple belief: that everyday essentials should be thoughtfully designed, responsibly made, and built to last."
          className="mb-12 max-w-3xl"
        />
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="aspect-[4/3] overflow-hidden rounded-modal border border-border">
            <img
              src="https://images.pexels.com/photos/6311392/pexels-photo-6311392.jpeg?auto=compress&cs=tinysrgb&w=900"
              alt="The Aurelin studio"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col justify-center gap-4 text-text-secondary leading-relaxed">
            <p>
              We started Aurelin because we were tired of disposable everything. The fast-fashion
              cycle, the throwaway culture, the products designed to break. We knew there was a
              better way.
            </p>
            <p>
              So we set out to make essentials the way they should be made — from premium materials,
              in factories we trust, designed to be repaired and loved for years.
            </p>
            <p>
              Today, we're a small team of designers and makers, obsessed with the details that
              matter. We hope you love what we've made.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12">
        <SectionHeading eyebrow="What we believe" title="Our values" className="mb-10" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <Card className="h-full p-6">
                <h3 className="font-display text-lg font-semibold text-text-primary">{v.title}</h3>
                <p className="mt-2 text-sm text-text-secondary">{v.desc}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
