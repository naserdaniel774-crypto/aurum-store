import React, { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Minus, Plus, ShoppingBag, Check, Loader2 } from 'lucide-react'
import { catalog } from '../data/catalog'
import { useCart } from '../context/CartContext'
import Footer from '../components/Footer'

const SHOPIFY_STORE = 'fehbs7-fz.myshopify.com'

function makeHandle(slug, name) {
  return `${slug}-${name}`
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
}

const getSizes = (slug) => {
  if (slug === 'shoes')        return ['UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10', 'UK 11', 'UK 12']
  if (slug === 'hats')         return ['One Size']
  if (slug === 'accessories')  return ['One Size']
  return ['S', 'M', 'L', 'XL']
}

export default function ProductPage() {
  const { categorySlug, productIndex } = useParams()
  const navigate = useNavigate()

  const cat     = catalog.find(c => c.slug === categorySlug)
  const product = cat?.products[parseInt(productIndex)]

  const { addToCart } = useCart()

  const sizes = getSizes(categorySlug)
  const [selectedSize, setSelectedSize] = useState(sizes.length === 1 ? sizes[0] : null)
  const [qty, setQty]                   = useState(1)
  const [sizeError, setSizeError]       = useState(false)
  const [added, setAdded]               = useState(false)
  const [ordering, setOrdering]         = useState(false)

  if (!cat || !product) {
    return (
      <div className="min-h-screen bg-warm-black flex flex-col items-center justify-center gap-6">
        <p className="text-ivory/40 text-lg font-light">Product not found.</p>
        <Link
          to="/"
          className="flex items-center gap-2 text-muted-gold text-sm tracking-widest uppercase font-mono hover:text-ivory transition-colors duration-300"
        >
          <ArrowLeft size={14} /> Back to home
        </Link>
      </div>
    )
  }

  const handleAddToCart = () => {
    if (!selectedSize) {
      setSizeError(true)
      setTimeout(() => setSizeError(false), 2000)
      return
    }
    addToCart(product, categorySlug, parseInt(productIndex), selectedSize, qty)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  const handleOrder = async () => {
    if (!selectedSize) {
      setSizeError(true)
      setTimeout(() => setSizeError(false), 2000)
      return
    }
    setOrdering(true)
    try {
      const handle = makeHandle(categorySlug, product.name)
      const res = await fetch(`https://${SHOPIFY_STORE}/products/${handle}.js`)
      if (!res.ok) throw new Error('Product not found')
      const data = await res.json()
      const variant = data.variants.find(v =>
        v.option1 === selectedSize || v.title === selectedSize
      ) || data.variants[0]
      const note = encodeURIComponent(`ITEM SELECTED BY CUSTOMER:\nProduct: ${product.name}\nSize: ${selectedSize}\nQty: ${qty}\nView exact item image: ${product.img}`)
      window.open(
        `https://${SHOPIFY_STORE}/cart/${variant.id}:${qty}?note=${note}`,
        '_blank', 'noopener,noreferrer'
      )
    } catch (err) {
      console.error('Shopify checkout error:', err)
    } finally {
      setOrdering(false)
    }
  }

  return (
    <div className="min-h-screen bg-warm-black">

      {/* ── Back nav ── */}
      <div className="pt-28 pb-4 px-6 lg:px-12 max-w-7xl mx-auto">
        <motion.button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-ivory/35 text-[11px] tracking-widest uppercase font-mono hover:text-muted-gold transition-colors duration-300"
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          <ArrowLeft size={12} strokeWidth={1.5} /> Back
        </motion.button>
      </div>

      {/* ── Main layout ── */}
      <section className="px-6 lg:px-12 py-10 pb-28 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-20 items-start">

          {/* Left – product image */}
          <motion.div
            className="aspect-[3/4] bg-[#f5f3f0] overflow-hidden flex items-center justify-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            {product.original && (
              <div className="absolute top-4 left-4 bg-muted-gold text-warm-black text-[9px] font-bold tracking-widest uppercase px-2 py-1 z-10">
                Sale
              </div>
            )}
            <img
              src={product.img}
              alt={product.name}
              className="w-full h-full object-contain p-8"
              onError={(e) => { e.target.style.opacity = '0' }}
            />
          </motion.div>

          {/* Right – details */}
          <motion.div
            className="flex flex-col lg:sticky lg:top-28"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Category link */}
            <Link
              to={`/collections/${cat.slug}`}
              className="text-muted-gold text-[10px] tracking-widest uppercase font-mono mb-3 hover:text-ivory transition-colors duration-300 w-fit"
            >
              {cat.category}
            </Link>

            {/* Name */}
            <h1 className="heading-display text-ivory text-3xl lg:text-5xl leading-tight mb-5">
              {product.name}
            </h1>

            {/* Price */}
            <div className="flex items-center gap-3 mb-8">
              {product.original && (
                <span className="text-ivory/30 text-base line-through font-mono">{product.original}</span>
              )}
              <span className="text-muted-gold text-2xl font-medium font-mono">{product.price}</span>
              {product.original && (
                <span className="bg-muted-gold text-warm-black text-[9px] font-bold tracking-widest uppercase px-2 py-1">
                  Sale
                </span>
              )}
            </div>

            <div className="h-px bg-white/8 mb-8" />

            {/* Size selector (hidden when One Size) */}
            {sizes.length > 1 && (
              <div className="mb-8">
                <p className={`text-[10px] tracking-widest uppercase font-mono mb-3 transition-colors duration-300 ${
                  sizeError ? 'text-red-400' : 'text-ivory/40'
                }`}>
                  {sizeError ? '⚠ Please select a size' : 'Select Size'}
                </p>
                <div className="flex gap-2 flex-wrap">
                  {sizes.map(size => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-[48px] h-11 px-3 border text-xs font-mono tracking-widest uppercase transition-all duration-200 ${
                        selectedSize === size
                          ? 'border-muted-gold bg-muted-gold/10 text-muted-gold'
                          : 'border-white/15 text-ivory/50 hover:border-ivory/40 hover:text-ivory'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="mb-10">
              <p className="text-ivory/40 text-[10px] tracking-widest uppercase font-mono mb-3">Quantity</p>
              <div className="flex items-center border border-white/15 w-fit">
                <button
                  onClick={() => setQty(q => Math.max(1, q - 1))}
                  className="w-11 h-11 flex items-center justify-center text-ivory/50 hover:text-ivory hover:bg-white/5 transition-all duration-200"
                >
                  <Minus size={13} strokeWidth={1.5} />
                </button>
                <span className="w-10 text-center text-ivory text-sm font-mono">{qty}</span>
                <button
                  onClick={() => setQty(q => q + 1)}
                  className="w-11 h-11 flex items-center justify-center text-ivory/50 hover:text-ivory hover:bg-white/5 transition-all duration-200"
                >
                  <Plus size={13} strokeWidth={1.5} />
                </button>
              </div>
            </div>

            {/* Add to Cart — primary */}
            <motion.button
              onClick={handleAddToCart}
              className={`w-full flex items-center justify-center gap-3 text-xs tracking-widest uppercase font-semibold py-4 transition-colors duration-300 mb-3 ${
                added
                  ? 'bg-muted-gold/20 text-muted-gold border border-muted-gold/40'
                  : 'bg-ivory text-warm-black hover:bg-muted-gold'
              }`}
              whileTap={{ scale: 0.98 }}
            >
              {added ? (
                <>
                  <Check size={15} strokeWidth={2} />
                  Added to Cart
                </>
              ) : (
                <>
                  <ShoppingBag size={15} strokeWidth={1.5} />
                  Add to Cart
                </>
              )}
            </motion.button>

            {/* Buy Now — Shopify checkout */}
            <motion.button
              onClick={handleOrder}
              disabled={ordering}
              className="w-full flex items-center justify-center gap-3 border border-white/20 text-ivory text-xs tracking-widest uppercase font-semibold py-4 hover:border-muted-gold hover:text-muted-gold transition-colors duration-300 mb-3 disabled:opacity-50"
              whileTap={{ scale: 0.98 }}
            >
              {ordering
                ? <Loader2 size={14} className="animate-spin" />
                : 'Buy Now →'
              }
            </motion.button>

            <p className="text-center text-ivory/20 text-[10px] font-mono tracking-wide">
              Secure checkout powered by Shopify
            </p>

            <div className="h-px bg-white/8 mt-8 mb-6" />

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-4 text-center">
              {[
                { label: 'Free Shipping', sub: 'Worldwide' },
                { label: 'Easy Returns', sub: '30-day policy' },
                { label: 'Secure Order', sub: 'Via Shopify' },
              ].map(b => (
                <div key={b.label}>
                  <p className="text-ivory text-[10px] font-medium tracking-wide mb-0.5">{b.label}</p>
                  <p className="text-ivory/30 text-[9px] font-mono">{b.sub}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
