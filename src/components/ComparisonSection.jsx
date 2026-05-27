import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Check, X } from 'lucide-react'

const rows = [
  { feature: 'Best Prices',        aurum: true,  others: false },
  { feature: 'Bundle Deals',       aurum: true,  others: false },
  { feature: 'Free Shipping',      aurum: true,  others: false },
  { feature: 'Track & Trace',      aurum: true,  others: false },
  { feature: '30-Day Returns',     aurum: true,  others: false },
  { feature: '24/7 Support',       aurum: true,  others: false },
]

const bullets = [
  'Premium quality fabrics, built to last',
  'Fast and reliable worldwide shipping',
  'Hassle-free 30-day returns',
  '24/7 customer support',
  'Best price guarantee on every piece',
]

export default function ComparisonSection() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section className="py-28 lg:py-40 px-6 lg:px-12 bg-warm-black border-y border-white/5">
      <div className="max-w-7xl mx-auto">

        {/* Section label */}
        <motion.div
          className="section-label mb-14 text-center"
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          ref={ref}
          transition={{ duration: 0.6 }}
        >
          — Why Choose Us
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* ── Left column ── */}
          <div>
            <motion.h2
              className="heading-display text-ivory text-4xl lg:text-6xl leading-tight mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              AURUM vs<br />
              <span className="text-muted-gold italic">Other Stores</span>
            </motion.h2>

            <motion.p
              className="text-ivory/45 text-sm leading-loose font-light mb-10 max-w-sm"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Discover why thousands of customers choose AURUM for their wardrobe.
              We offer unbeatable quality, value, and service — every time.
            </motion.p>

            {/* Bullet list */}
            <ul className="flex flex-col gap-4 mb-12">
              {bullets.map((item, i) => (
                <motion.li
                  key={item}
                  className="flex items-center gap-3 text-ivory/70 text-sm font-light"
                  initial={{ opacity: 0, x: -16 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: i * 0.07 + 0.3 }}
                >
                  <span className="flex-shrink-0 w-5 h-5 rounded-full border border-muted-gold/40 flex items-center justify-center">
                    <Check size={11} className="text-muted-gold" strokeWidth={2.5} />
                  </span>
                  {item}
                </motion.li>
              ))}
            </ul>

            <motion.a
              href="#"
              className="btn-primary inline-flex"
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.65 }}
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.97 }}
            >
              Shop with Confidence <span>→</span>
            </motion.a>
          </div>

          {/* ── Right column — comparison table ── */}
          <motion.div
            className="border border-white/8 overflow-hidden"
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.75, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Table header */}
            <div className="grid grid-cols-3 border-b border-white/8 bg-white/[0.03]">
              <div className="col-span-1 py-5 px-6" />
              <div className="py-5 px-4 text-center">
                <p className="text-ivory text-xs font-semibold tracking-widest uppercase">AURUM™</p>
              </div>
              <div className="py-5 px-4 text-center border-l border-white/8">
                <p className="text-ivory/30 text-xs font-medium tracking-widest uppercase">Other Stores</p>
              </div>
            </div>

            {/* Table rows */}
            {rows.map((row, i) => (
              <motion.div
                key={row.feature}
                className="grid grid-cols-3 border-b border-white/5 last:border-b-0 group hover:bg-white/[0.02] transition-colors duration-200"
                initial={{ opacity: 0, x: 20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.45, delay: i * 0.06 + 0.45 }}
              >
                {/* Feature name */}
                <div className="col-span-1 py-5 px-6 flex items-center">
                  <span className="text-ivory/60 text-sm font-medium">{row.feature}</span>
                </div>

                {/* AURUM cell */}
                <div className="py-5 px-4 flex items-center justify-center">
                  <motion.span
                    className="w-7 h-7 rounded-full bg-muted-gold/10 border border-muted-gold/30 flex items-center justify-center"
                    whileHover={{ scale: 1.15 }}
                  >
                    <Check size={13} className="text-muted-gold" strokeWidth={2.5} />
                  </motion.span>
                </div>

                {/* Others cell */}
                <div className="py-5 px-4 flex items-center justify-center border-l border-white/5">
                  <span className="w-7 h-7 rounded-full bg-red-900/10 border border-red-900/20 flex items-center justify-center">
                    <X size={13} className="text-red-500/60" strokeWidth={2.5} />
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  )
}
