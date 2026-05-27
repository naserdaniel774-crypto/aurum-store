import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const editorials = [
  {
    id: 1,
    caption: 'Evening Fit',
    tag: '01',
    img: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800&q=80&fit=crop',
    size: 'large',
  },
  {
    id: 2,
    caption: 'Weekend Casual',
    tag: '02',
    img: 'https://images.unsplash.com/photo-1516826957135-700dedea698c?w=800&q=80&fit=crop',
    size: 'small',
  },
  {
    id: 3,
    caption: 'Minimal Layers',
    tag: '03',
    img: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=800&q=80&fit=crop',
    size: 'small',
  },
  {
    id: 4,
    caption: 'Urban Refinement',
    tag: '04',
    img: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=800&q=80&fit=crop',
    size: 'wide',
  },
  {
    id: 5,
    caption: 'Street Heritage',
    tag: '05',
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80&fit=crop',
    size: 'medium',
  },
]

function EditorialCard({ item, index }) {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })
  const [hovered, setHovered] = React.useState(false)

  return (
    <motion.div
      ref={ref}
      className="relative overflow-hidden group cursor-pointer"
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.75, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image */}
      <div className="relative overflow-hidden w-full h-full">
        <motion.img
          src={item.img}
          alt={item.caption}
          className="w-full h-full object-cover"
          animate={hovered ? { scale: 1.08 } : { scale: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        />
        {/* Overlay on hover */}
        <motion.div
          className="absolute inset-0 bg-warm-black/40"
          animate={hovered ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.4 }}
        />
      </div>

      {/* Caption */}
      <div className="absolute bottom-0 left-0 right-0 p-5 flex items-end justify-between">
        <motion.div
          animate={hovered ? { y: 0, opacity: 1 } : { y: 8, opacity: 0 }}
          transition={{ duration: 0.35 }}
        >
          <p className="text-ivory/50 text-[9px] tracking-ultra uppercase font-mono mb-1">{item.tag}</p>
          <p className="text-ivory text-sm font-medium tracking-wide">{item.caption}</p>
        </motion.div>
        <motion.button
          className="text-ivory/60 hover:text-ivory transition-colors text-xs tracking-widest uppercase font-mono"
          animate={hovered ? { opacity: 1, x: 0 } : { opacity: 0, x: 8 }}
          transition={{ duration: 0.35 }}
        >
          View →
        </motion.button>
      </div>
    </motion.div>
  )
}

export default function Lookbook() {
  const [ref, inView] = useInView({ threshold: 0.05, triggerOnce: true })

  return (
    <section id="lookbook" className="py-28 lg:py-40 px-6 lg:px-12 max-w-7xl mx-auto">
      {/* Header */}
      <div ref={ref} className="flex flex-col md:flex-row md:items-end md:justify-between mb-14 gap-6">
        <div>
          <motion.div
            className="section-label mb-4"
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            — Editorial
          </motion.div>
          <motion.h2
            className="heading-display text-ivory text-5xl lg:text-6xl"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            Lookbook
          </motion.h2>
        </div>
        <motion.p
          className="text-ivory/40 text-sm font-light leading-relaxed max-w-xs"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          Curated edits styled for the modern wardrobe — each piece worn with intention.
        </motion.p>
      </div>

      {/* Editorial grid */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 lg:gap-4">
        {/* Large item — spans 2 rows */}
        <div className="row-span-2 col-span-1" style={{ minHeight: '600px' }}>
          <EditorialCard item={editorials[0]} index={0} />
        </div>

        {/* Top right items */}
        <div className="aspect-square">
          <EditorialCard item={editorials[1]} index={1} />
        </div>
        <div className="aspect-square">
          <EditorialCard item={editorials[2]} index={2} />
        </div>

        {/* Bottom row wide */}
        <div className="col-span-1 lg:col-span-2 aspect-[2/1]">
          <EditorialCard item={editorials[3]} index={3} />
        </div>

        {/* Portrait right — only visible on desktop */}
        <div className="hidden lg:block col-span-1 row-span-1" style={{ gridRow: '2 / 4', gridColumn: '3 / 4' }}>
          <EditorialCard item={editorials[4]} index={4} />
        </div>
      </div>

      {/* Mobile extra card */}
      <div className="lg:hidden mt-3 aspect-[3/4]">
        <EditorialCard item={editorials[4]} index={4} />
      </div>
    </section>
  )
}
