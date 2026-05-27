import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { catalog } from '../data/catalog'

const VISIBLE = 4

function ProductCard({ product, index, inView, productIndex, categorySlug }) {
  const [hovered, setHovered] = useState(false)
  const navigate = useNavigate()

  return (
    <motion.div
      className="w-full cursor-pointer"
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => navigate(`/products/${categorySlug}/${productIndex}`)}
    >
      <div className="relative overflow-hidden aspect-[3/4] bg-[#f5f3f0] mb-4">
        <motion.img
          src={product.img}
          alt={product.name}
          className="w-full h-full object-contain p-3"
          animate={hovered ? { scale: 1.05 } : { scale: 1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          onError={(e) => { e.target.style.opacity = '0' }}
        />
        {product.original && (
          <div className="absolute top-3 left-3 bg-muted-gold text-warm-black text-[9px] font-bold tracking-widest uppercase px-2 py-1">
            Sale
          </div>
        )}
        <motion.div
          className="absolute bottom-3 left-3 right-3 bg-warm-black text-ivory text-[10px] tracking-widest uppercase font-medium py-3 flex items-center justify-center"
          initial={{ y: 14, opacity: 0 }}
          animate={hovered ? { y: 0, opacity: 1 } : { y: 14, opacity: 0 }}
          transition={{ duration: 0.22 }}
        >
          View Product
        </motion.div>
      </div>
      <h4 className="text-ivory text-sm font-medium mb-1.5 leading-tight">{product.name}</h4>
      <div className="flex items-center gap-2">
        {product.original && (
          <span className="text-ivory/30 text-xs line-through font-mono">{product.original}</span>
        )}
        <span className="text-muted-gold text-sm font-medium font-mono">{product.price}</span>
      </div>
    </motion.div>
  )
}

function CategoryRow({ cat, catIndex }) {
  const [ref, inView] = useInView({ threshold: 0.05, triggerOnce: true })
  const [page, setPage] = useState(0)
  const totalPages = Math.ceil(cat.products.length / VISIBLE)
  const visible = cat.products.slice(page * VISIBLE, page * VISIBLE + VISIBLE)

  return (
    <div ref={ref} className="mb-20 last:mb-0">
      <div className="flex items-center justify-between mb-8">
        <motion.h3
          className="heading-display text-ivory text-3xl lg:text-4xl"
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: catIndex * 0.04 }}
        >
          {cat.category}
          <span className="ml-3 text-muted-gold/50 font-sans text-sm font-normal tracking-normal">
            ({cat.products.length})
          </span>
        </motion.h3>
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Link
            to={`/collections/${cat.slug}`}
            className="text-muted-gold text-[10px] tracking-widest uppercase font-mono hover:text-ivory transition-colors duration-300 hidden sm:flex items-center gap-1.5"
          >
            View all →
          </Link>
        </motion.div>
      </div>

      <motion.div
        className="h-px bg-white/8 mb-8 origin-left"
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : {}}
        transition={{ duration: 0.8, delay: catIndex * 0.04 + 0.1 }}
      />

      <AnimatePresence mode="wait">
        <motion.div
          key={page}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          {visible.map((p, i) => (
            <ProductCard
              key={`${page}-${i}`}
              product={p}
              index={i}
              inView={inView}
              productIndex={page * VISIBLE + i}
              categorySlug={cat.slug}
            />
          ))}
        </motion.div>
      </AnimatePresence>

      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-4 mt-10">
          <motion.button
            onClick={() => setPage(p => Math.max(0, p - 1))}
            disabled={page === 0}
            className={`w-9 h-9 border flex items-center justify-center transition-all duration-300 ${page === 0 ? 'border-white/10 text-ivory/20 cursor-not-allowed' : 'border-ivory/30 text-ivory hover:border-muted-gold hover:text-muted-gold'}`}
            whileTap={page > 0 ? { scale: 0.92 } : {}}
          >
            <ChevronLeft size={14} strokeWidth={1.5} />
          </motion.button>
          <div className="flex items-center gap-2">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button key={i} onClick={() => setPage(i)} className="flex items-center justify-center w-5 h-5">
                <motion.span
                  className="block rounded-full"
                  animate={i === page
                    ? { width: 20, height: 4, backgroundColor: '#B8A07A' }
                    : { width: 4,  height: 4, backgroundColor: 'rgba(255,255,255,0.2)' }}
                  transition={{ duration: 0.3 }}
                />
              </button>
            ))}
          </div>
          <motion.button
            onClick={() => setPage(p => Math.min(totalPages - 1, p + 1))}
            disabled={page === totalPages - 1}
            className={`w-9 h-9 border flex items-center justify-center transition-all duration-300 ${page === totalPages - 1 ? 'border-white/10 text-ivory/20 cursor-not-allowed' : 'border-ivory/30 text-ivory hover:border-muted-gold hover:text-muted-gold'}`}
            whileTap={page < totalPages - 1 ? { scale: 0.92 } : {}}
          >
            <ChevronRight size={14} strokeWidth={1.5} />
          </motion.button>
        </div>
      )}
    </div>
  )
}

export default function ProductShowcase() {
  const [ref, inView] = useInView({ threshold: 0.03, triggerOnce: true })
  const total = catalog.reduce((sum, c) => sum + c.products.length, 0)

  return (
    <section className="py-28 lg:py-40 px-6 lg:px-12 max-w-7xl mx-auto">
      <div ref={ref} className="mb-20">
        <motion.div
          className="section-label mb-4"
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          — Full Catalogue · {total} Products
        </motion.div>
        <motion.h2
          className="heading-display text-ivory text-5xl lg:text-7xl"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          Shop Everything
        </motion.h2>
      </div>
      {catalog.map((cat, i) => (
        <CategoryRow key={cat.category} cat={cat} catIndex={i} />
      ))}
    </section>
  )
}
