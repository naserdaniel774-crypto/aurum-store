import React, { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react'
import { catalog } from '../data/catalog'
import Footer from '../components/Footer'

const PER_PAGE = 12

function ProductCard({ product, index, productIndex, categorySlug }) {
  const [hovered, setHovered] = useState(false)
  const navigate = useNavigate()

  return (
    <motion.div
      className="w-full cursor-pointer"
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: (index % PER_PAGE) * 0.04, ease: [0.22, 1, 0.36, 1] }}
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

export default function CollectionPage() {
  const { slug } = useParams()
  const [page, setPage] = useState(0)

  const cat = catalog.find(c => c.slug === slug)

  // Reset to page 0 whenever slug changes
  useEffect(() => {
    setPage(0)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [slug])

  if (!cat) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-6">
        <p className="text-ivory/40 text-lg font-light">Collection not found.</p>
        <Link
          to="/"
          className="flex items-center gap-2 text-muted-gold text-sm tracking-widest uppercase font-mono hover:text-ivory transition-colors duration-300"
        >
          <ArrowLeft size={14} /> Back to home
        </Link>
      </div>
    )
  }

  const totalPages = Math.ceil(cat.products.length / PER_PAGE)
  const visible = cat.products.slice(page * PER_PAGE, page * PER_PAGE + PER_PAGE)

  const handlePageChange = (next) => {
    setPage(next)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Find sibling categories for the mini-nav
  const otherCategories = catalog.filter(c => c.slug !== slug)

  return (
    <div className="min-h-screen bg-warm-black">
      {/* Page hero */}
      <div className="relative pt-32 pb-16 px-6 lg:px-12 border-b border-white/5">
        <div className="max-w-7xl mx-auto">
          {/* Breadcrumb */}
          <motion.div
            className="flex items-center gap-3 mb-10"
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link
              to="/"
              className="flex items-center gap-2 text-ivory/35 text-[11px] tracking-widest uppercase font-mono hover:text-muted-gold transition-colors duration-300"
            >
              <ArrowLeft size={12} strokeWidth={1.5} />
              Back
            </Link>
            <span className="text-ivory/15 text-[11px] font-mono">/</span>
            <span className="text-ivory/35 text-[11px] tracking-widest uppercase font-mono">The Collection</span>
            <span className="text-ivory/15 text-[11px] font-mono">/</span>
            <span className="text-muted-gold text-[11px] tracking-widest uppercase font-mono">{cat.category}</span>
          </motion.div>

          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div>
              <motion.p
                className="text-muted-gold text-[10px] tracking-widest uppercase font-mono mb-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                — Shop by Category
              </motion.p>
              <motion.h1
                className="heading-display text-ivory text-5xl lg:text-7xl leading-none"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              >
                {cat.category}
              </motion.h1>
            </div>
            <motion.p
              className="text-ivory/25 text-sm font-mono"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              {cat.products.length} pieces
            </motion.p>
          </div>
        </div>
      </div>

      {/* Category switcher strip */}
      <div className="border-b border-white/5 overflow-x-auto scrollbar-hide">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center gap-0">
          {catalog.map(c => (
            <Link
              key={c.slug}
              to={`/collections/${c.slug}`}
              className={`relative flex-shrink-0 px-5 py-4 text-[10px] tracking-widest uppercase font-mono transition-colors duration-300 whitespace-nowrap ${
                c.slug === slug
                  ? 'text-muted-gold'
                  : 'text-ivory/30 hover:text-ivory/70'
              }`}
            >
              {c.category}
              {c.slug === slug && (
                <motion.span
                  layoutId="cat-underline"
                  className="absolute bottom-0 left-5 right-5 h-px bg-muted-gold"
                  transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                />
              )}
            </Link>
          ))}
        </div>
      </div>

      {/* Products grid */}
      <section className="py-16 lg:py-20 px-6 lg:px-12 max-w-7xl mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${slug}-${page}`}
            className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {visible.map((p, i) => (
              <ProductCard
                key={`${page}-${i}`}
                product={p}
                index={i}
                productIndex={page * PER_PAGE + i}
                categorySlug={slug}
              />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-6">
            <motion.button
              onClick={() => handlePageChange(Math.max(0, page - 1))}
              disabled={page === 0}
              className={`w-10 h-10 border flex items-center justify-center transition-all duration-300 ${
                page === 0
                  ? 'border-white/8 text-ivory/15 cursor-not-allowed'
                  : 'border-ivory/25 text-ivory hover:border-muted-gold hover:text-muted-gold'
              }`}
              whileTap={page > 0 ? { scale: 0.92 } : {}}
            >
              <ChevronLeft size={16} strokeWidth={1.5} />
            </motion.button>

            <div className="flex items-center gap-2">
              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => handlePageChange(i)}
                  className="flex items-center justify-center w-6 h-6"
                >
                  <motion.span
                    className="block rounded-full"
                    animate={
                      i === page
                        ? { width: 24, height: 4, backgroundColor: '#B8A07A' }
                        : { width: 4, height: 4, backgroundColor: 'rgba(255,255,255,0.15)' }
                    }
                    transition={{ duration: 0.3 }}
                  />
                </button>
              ))}
            </div>

            <motion.button
              onClick={() => handlePageChange(Math.min(totalPages - 1, page + 1))}
              disabled={page === totalPages - 1}
              className={`w-10 h-10 border flex items-center justify-center transition-all duration-300 ${
                page === totalPages - 1
                  ? 'border-white/8 text-ivory/15 cursor-not-allowed'
                  : 'border-ivory/25 text-ivory hover:border-muted-gold hover:text-muted-gold'
              }`}
              whileTap={page < totalPages - 1 ? { scale: 0.92 } : {}}
            >
              <ChevronRight size={16} strokeWidth={1.5} />
            </motion.button>
          </div>
        )}
      </section>

      <Footer />
    </div>
  )
}
