import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Truck, ShieldCheck, RotateCcw, Sparkles } from 'lucide-react';
import type { Product, Category } from '../types';
import { getFeaturedProducts, getCategories } from '../services/catalog';
import { testimonials } from '../data/mock';
import { ProductGrid } from '../components/products/ProductGrid';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Rating } from '../components/ui/Rating';
import { formatPrice } from '../lib/utils';

export function HomePage() {
  const [featured, setFeatured] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getFeaturedProducts(8), getCategories()]).then(([f, c]) => {
      setFeatured(f);
      setCategories(c);
      setLoading(false);
    });
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-b from-surface via-bg to-bg" />
          <div className="absolute -right-40 top-20 h-96 w-96 rounded-full bg-secondary/10 blur-3xl" />
          <div className="absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />
        </div>
        <div className="container-page grid items-center gap-12 py-20 lg:grid-cols-2 lg:py-32">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-6"
          >
            <span className="inline-flex w-fit items-center gap-2 rounded-pill border border-border bg-card px-3 py-1 text-xs font-medium text-text-secondary">
              <Sparkles className="h-3.5 w-3.5 text-secondary" />
              New season — Autumn 2025
            </span>
            <h1 className="font-display text-display font-bold tracking-tight text-text-primary text-balance">
              Essentials, elevated.
            </h1>
            <p className="max-w-md text-lg text-text-secondary">
              Thoughtfully designed pieces made from premium materials. Built to last, made to be lived in.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Button size="lg" to="/products">
                Shop the collection
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="lg" to="/products?filter=new">
                New arrivals
              </Button>
            </div>
            <div className="mt-4 flex items-center gap-6 text-sm text-text-muted">
              <div className="flex items-center gap-1.5">
                <Rating value={4.8} showCount={false} />
                <span>4.8 from 2,400+ reviews</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              {featured.slice(0, 4).map((p, i) => (
                <Link
                  key={p.id}
                  to={`/products/${p.slug}`}
                  className={`group relative overflow-hidden rounded-card border border-border ${i % 2 === 1 ? 'mt-8' : ''}`}
                >
                  <div className="aspect-[3/4] overflow-hidden bg-surface">
                    <img
                      src={p.images[0]?.url}
                      alt={p.name}
                      loading="eager"
                      className="h-full w-full object-cover transition-transform duration-500 ease-spring group-hover:scale-105"
                    />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-3">
                    <p className="text-xs font-medium text-white">{p.name}</p>
                    <p className="text-xs text-white/80">{formatPrice(p.price)}</p>
                  </div>
                </Link>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust bar */}
      <section className="border-y border-border bg-surface">
        <div className="container-page grid grid-cols-2 gap-6 py-8 md:grid-cols-4">
          {[
            { icon: Truck, title: 'Free shipping', desc: 'On orders over $75' },
            { icon: RotateCcw, title: '30-day returns', desc: 'Easy and free' },
            { icon: ShieldCheck, title: '2-year warranty', desc: 'On every product' },
            { icon: Sparkles, title: 'Premium materials', desc: 'Responsibly sourced' },
          ].map((f) => (
            <div key={f.title} className="flex items-center gap-3">
              <f.icon className="h-6 w-6 shrink-0 text-secondary" />
              <div>
                <p className="text-sm font-medium text-text-primary">{f.title}</p>
                <p className="text-xs text-text-muted">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="container-page py-20">
        <SectionHeading
          eyebrow="Browse"
          title="Shop by category"
          subtitle="Find exactly what you need across our curated collections."
          className="mb-10"
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link to={`/products?category=${cat.slug}`}>
                <Card className="group relative overflow-hidden">
                  <div className="aspect-[4/3] overflow-hidden bg-surface">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 ease-spring group-hover:scale-105"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-5">
                    <h3 className="font-display text-lg font-semibold text-white">{cat.name}</h3>
                    <p className="mt-0.5 text-sm text-white/80">{cat.productCount} products</p>
                  </div>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured products */}
      <section className="container-page py-12">
        <div className="mb-10 flex items-end justify-between gap-4">
          <SectionHeading eyebrow="Curated" title="Featured pieces" />
          <Button variant="ghost" to="/products" className="shrink-0">
            View all <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
        <ProductGrid products={featured} loading={loading} columns={4} />
      </section>

      {/* Editorial banner */}
      <section className="container-page py-20">
        <div className="relative overflow-hidden rounded-modal border border-border">
          <div className="grid lg:grid-cols-2">
            <div className="flex flex-col justify-center gap-5 p-10 lg:p-16">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-secondary">The studio journal</span>
              <h2 className="font-display text-h2 font-bold text-text-primary text-balance">
                Made to last, designed to be lived in.
              </h2>
              <p className="max-w-md text-text-secondary">
                We believe in fewer, better things. Every Aurelin piece is designed in-house,
                made from responsibly sourced materials, and built to outlast trends.
              </p>
              <div>
                <Button variant="outline" to="/about">
                  Our story <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <div className="aspect-[4/3] lg:aspect-auto lg:h-full">
              <img
                src="https://images.pexels.com/photos/6311392/pexels-photo-6311392.jpeg?auto=compress&cs=tinysrgb&w=900"
                alt="The Aurelin studio"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="container-page py-12">
        <SectionHeading
          eyebrow="Loved by customers"
          title="What people are saying"
          align="center"
          className="mb-12"
        />
        <div className="grid gap-5 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <Card className="flex h-full flex-col gap-4 p-6">
                <Rating value={t.rating} showCount={false} />
                <p className="flex-1 text-text-secondary">"{t.quote}"</p>
                <div>
                  <p className="text-sm font-medium text-text-primary">{t.author}</p>
                  <p className="text-xs text-text-muted">{t.role}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
