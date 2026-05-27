import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const values = [
  {
    number: '01',
    title: 'Premium Fabrics',
    desc: 'We source only the finest materials — Japanese cotton, Italian wool, Portuguese linen — because what touches your skin should feel as good as it looks.',
    icon: '◈',
  },
  {
    number: '02',
    title: 'Modern Fit',
    desc: 'Silhouettes engineered for today. Relaxed but deliberate, structured yet easy. Every garment moves with you without compromising your look.',
    icon: '◇',
  },
  {
    number: '03',
    title: 'Everyday Luxury',
    desc: 'No occasion is too small. Our pieces are built for the coffee run and the boardroom alike — quiet confidence without the noise.',
    icon: '◉',
  },
]

export default function BrandValues() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section className="py-28 lg:py-40 bg-deep-brown/20 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div ref={ref} className="text-center mb-20">
          <motion.div
            className="section-label mb-4 inline-block"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            — Why Aurum
          </motion.div>
          <div className="overflow-hidden">
            <motion.h2
              className="heading-display text-ivory text-5xl lg:text-7xl mt-4"
              initial={{ y: '100%' }}
              animate={inView ? { y: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              The Standard
            </motion.h2>
          </div>
        </div>

        {/* Value cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/5">
          {values.map((value, i) => (
            <motion.div
              key={value.number}
              className="bg-warm-black p-10 lg:p-14 group relative overflow-hidden"
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ backgroundColor: '#1f1a17' }}
            >
              {/* Background accent on hover */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-muted-gold/5 to-transparent"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.4 }}
              />

              {/* Number + icon */}
              <div className="flex items-center justify-between mb-10">
                <span className="text-muted-gold/30 font-mono text-xs tracking-ultra">{value.number}</span>
                <motion.span
                  className="text-muted-gold text-2xl"
                  whileHover={{ rotate: 45, scale: 1.2 }}
                  transition={{ duration: 0.3 }}
                >
                  {value.icon}
                </motion.span>
              </div>

              {/* Divider */}
              <motion.div
                className="h-px bg-muted-gold/20 mb-8 origin-left"
                initial={{ scaleX: 0 }}
                animate={inView ? { scaleX: 1 } : {}}
                transition={{ duration: 0.8, delay: i * 0.15 + 0.4 }}
              />

              <h3 className="heading-display text-ivory text-2xl lg:text-3xl mb-5 group-hover:text-muted-gold transition-colors duration-400">
                {value.title}
              </h3>
              <p className="text-ivory/45 text-sm leading-loose font-light">{value.desc}</p>

              {/* Bottom link */}
              <motion.div
                className="mt-10 flex items-center gap-2 text-muted-gold/60 text-[10px] tracking-ultra uppercase font-mono group-hover:text-muted-gold transition-colors duration-300"
                whileHover={{ x: 4 }}
              >
                Learn more <span>→</span>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
