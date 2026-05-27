import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useInView } from 'react-intersection-observer'
import { catalog } from '../data/catalog'

// Map catalog data to the display categories with curated Unsplash hero images
const categories = [
  {
    id: 1, slug: 'hoodies-jackets', name: 'Hoodies & Jackets',
    // Man in grey hoodie + sunglasses leaning against urban wall
    img: 'https://images.unsplash.com/photo-1564557287817-3785e38ec1f5?w=800&q=85&fit=crop&crop=top',
  },
  {
    id: 2, slug: 'shoes', name: 'Shoes',
    // Man wearing Air Jordan 1s perched on building ledge, Zürich
    img: 'https://images.unsplash.com/photo-1556906781-9a412961c28c?w=800&q=85&fit=crop&crop=center',
  },
  {
    id: 3, slug: 'polos', name: 'Polos',
    // Man wearing a fitted black polo shirt, clean portrait
    img: 'https://images.unsplash.com/photo-1625910513399-c9fcba54338c?w=800&q=85&fit=crop&crop=top',
  },
  {
    id: 4, slug: 'pants-shorts', name: 'Pants & Shorts',
    // Luxury fashion editorial — high-waisted plaid trousers, minimalist styling
    img: 'https://images.unsplash.com/photo-1570653321427-0e4d0c40bb84?w=800&q=85&fit=crop&crop=center',
  },
  {
    id: 5, slug: 'sweaters', name: 'Sweaters',
    // Woman in oversized grey knit sweater, soft minimalist portrait
    img: 'https://images.unsplash.com/photo-1574201635302-388dd92a4c3f?w=800&q=85&fit=crop&crop=top',
  },
  {
    id: 6, slug: 'tees', name: 'Tees',
    // Man in crew-neck tee and cap on sidewalk, street lifestyle portrait
    img: 'https://images.unsplash.com/photo-1589902860314-e910697dea18?w=800&q=85&fit=crop&crop=top',
  },
  {
    id: 7, slug: 'hats', name: 'Hats',
    // Clean grey baseball cap on white surface, minimalist product shot
    img: 'https://images.unsplash.com/photo-1521369909029-2afed882baee?w=800&q=85&fit=crop&crop=center',
  },
  {
    id: 8, slug: 'accessories', name: 'Accessories',
    // Wallet, watch, and essentials flat-lay on table
    img: 'https://images.unsplash.com/photo-1689903777412-8a5867a392a1?w=800&q=85&fit=crop&crop=center',
  },
].map(cat => ({
  ...cat,
  count: `${catalog.find(c => c.slug === cat.slug)?.products.length ?? 0} pieces`,
}))

const MotionLink = motion(Link)

function CategoryCard({ cat, index, style }) {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })
  const [hovered, setHovered] = React.useState(false)

  return (
    <MotionLink
      to={`/collections/${cat.slug}`}
      ref={ref}
      className="relative overflow-hidden cursor-pointer block"
      style={style}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image */}
      <motion.img
        src={cat.img}
        alt={cat.name}
        className="absolute inset-0 w-full h-full object-cover"
        animate={hovered ? { scale: 1.07 } : { scale: 1 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* Gradient */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-t from-warm-black via-warm-black/25 to-transparent"
        animate={hovered ? { opacity: 1 } : { opacity: 0.8 }}
        transition={{ duration: 0.4 }}
      />

      {/* Content */}
      <div className="absolute inset-0 p-5 lg:p-6 flex flex-col justify-end">
        <motion.div
          animate={hovered ? { y: 0 } : { y: 5 }}
          transition={{ duration: 0.35 }}
        >
          <p className="text-muted-gold text-[9px] tracking-ultra uppercase font-mono mb-1.5">
            {cat.count}
          </p>
          <h3 className="heading-display text-ivory text-xl lg:text-2xl leading-tight mb-2">
            {cat.name}
          </h3>
          <motion.div
            className="flex items-center gap-2 text-ivory/50 text-[10px] tracking-ultra uppercase font-mono"
            animate={hovered ? { opacity: 1, x: 0 } : { opacity: 0, x: -8 }}
            transition={{ duration: 0.3 }}
          >
            Shop now <span className="text-muted-gold">→</span>
          </motion.div>
        </motion.div>
      </div>

      {/* Gold border on hover */}
      <motion.div
        className="absolute inset-0 border border-muted-gold/40 pointer-events-none"
        animate={hovered ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.3 }}
      />
    </MotionLink>
  )
}

export default function FeaturedCollection() {
  const [ref, inView] = useInView({ threshold: 0.05, triggerOnce: true })

  return (
    <section id="collection" className="py-28 lg:py-40 px-6 lg:px-12 max-w-7xl mx-auto">
      {/* Header */}
      <div ref={ref} className="flex flex-col md:flex-row md:items-end md:justify-between mb-14 gap-6">
        <div>
          <motion.div
            className="section-label mb-4"
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            — Shop by Category
          </motion.div>
          <motion.h2
            className="heading-display text-ivory text-5xl lg:text-6xl"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            The Collection
          </motion.h2>
        </div>
        <motion.a
          href="#"
          className="text-muted-gold text-xs tracking-ultra uppercase font-medium hover:text-ivory transition-colors duration-300 flex items-center gap-2 self-start md:self-auto"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          whileHover={{ x: 4 }}
        >
          View All <span>→</span>
        </motion.a>
      </div>

      {/*
        Desktop grid layout (3 columns):
          [Hoodies]  [Shoes — tall]  [Polos    ]
          [Pants  ]  [Shoes — tall]  [Sweaters ]
          [Shirts — full width                  ]
          [Hats   ]  [Accessories — 2 cols      ]

        Mobile: 2 columns, equal rows
      */}

      {/* Desktop layout */}
      <div className="hidden lg:grid grid-cols-3 gap-4">
        {/* Row 1 */}
        <CategoryCard cat={categories[0]} index={0} style={{ height: '300px' }} />
        <div className="row-span-2" style={{ height: '616px' }}>
          <CategoryCard cat={categories[1]} index={1} style={{ height: '100%' }} />
        </div>
        <CategoryCard cat={categories[2]} index={2} style={{ height: '300px' }} />

        {/* Row 2 */}
        <CategoryCard cat={categories[3]} index={3} style={{ height: '300px' }} />
        <CategoryCard cat={categories[4]} index={4} style={{ height: '300px' }} />

        {/* Row 3 — Shirts full width */}
        <div className="col-span-3" style={{ height: '260px' }}>
          <CategoryCard cat={categories[5]} index={5} style={{ height: '100%' }} />
        </div>

        {/* Row 4 — Hats + Accessories */}
        <CategoryCard cat={categories[6]} index={6} style={{ height: '260px' }} />
        <div className="col-span-2" style={{ height: '260px' }}>
          <CategoryCard cat={categories[7]} index={7} style={{ height: '100%' }} />
        </div>
      </div>

      {/* Mobile layout — 2 equal columns */}
      <div className="grid lg:hidden grid-cols-2 gap-3">
        {categories.map((cat, i) => (
          <CategoryCard key={cat.id} cat={cat} index={i} style={{ height: '200px' }} />
        ))}
      </div>
    </section>
  )
}
