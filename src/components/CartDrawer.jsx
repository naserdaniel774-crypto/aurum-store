import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Minus, Plus, ShoppingBag, Trash2, Loader2 } from 'lucide-react'
import { useCart } from '../context/CartContext'

const SHOPIFY_STORE = 'fehbs7-fz.myshopify.com'
const WHATSAPP_NUMBER = '971503453805'

function makeHandle(slug, name) {
  return `${slug}-${name}`
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
}

export default function CartDrawer() {
  const { items, isOpen, setIsOpen, removeItem, updateQty, totalItems, totalPrice } = useCart()
  const [checkingOut, setCheckingOut] = useState(false)

  const handleCheckout = async () => {
    if (items.length === 0) return
    setCheckingOut(true)

    try {
      const cartParts = []

      for (const item of items) {
        const handle = makeHandle(item.categorySlug, item.product.name)
        const res = await fetch(`https://${SHOPIFY_STORE}/products/${handle}.js`)
        if (!res.ok) throw new Error(`Not found: ${handle}`)
        const data = await res.json()

        const variant = data.variants.find(v =>
          v.option1 === item.selectedSize || v.title === item.selectedSize
        ) || data.variants[0]

        cartParts.push(`${variant.id}:${item.qty}`)
      }

      const noteLines = [
        'ITEMS SELECTED BY CUSTOMER:',
        ...items.map((item, i) =>
          `${i + 1}. ${item.product.name}${item.selectedSize !== 'One Size' ? ` — Size ${item.selectedSize}` : ''} x${item.qty}\n   View image: ${item.product.img}`
        )
      ].join('\n')
      const note = encodeURIComponent(noteLines)
      const cartUrl = `https://${SHOPIFY_STORE}/cart/${cartParts.join(',')}?note=${note}`
      window.open(cartUrl, '_blank', 'noopener,noreferrer')
    } catch (err) {
      console.error('Shopify checkout error:', err)
      // Fallback to WhatsApp
      const lines = [
        `🛍️ Hi AURUM, I'd like to place an order!`,
        ``,
        ...items.map(item =>
          `• ${item.qty}× ${item.product.name}${item.selectedSize !== 'One Size' ? ` (${item.selectedSize})` : ''} — ${item.product.price}`
        ),
        ``,
        `💰 Total: Dhs. ${totalPrice.toFixed(2)}`,
        ``,
        `Please confirm availability and next steps.`,
      ].join('\n')
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines)}`, '_blank', 'noopener,noreferrer')
    } finally {
      setCheckingOut(false)
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-warm-black/70 backdrop-blur-sm z-[150]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setIsOpen(false)}
          />

          {/* Drawer */}
          <motion.div
            className="fixed top-0 right-0 h-full w-full max-w-[420px] bg-[#1e1b19] z-[160] flex flex-col border-l border-white/8 shadow-2xl"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-white/8 flex-shrink-0">
              <div className="flex items-center gap-3">
                <ShoppingBag size={15} strokeWidth={1.5} className="text-muted-gold" />
                <h2 className="text-ivory text-[11px] tracking-widest uppercase font-mono">Your Cart</h2>
                {totalItems > 0 && (
                  <span className="bg-muted-gold text-warm-black text-[9px] font-bold w-5 h-5 flex items-center justify-center rounded-full">
                    {totalItems}
                  </span>
                )}
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-ivory/40 hover:text-ivory transition-colors duration-200"
              >
                <X size={18} strokeWidth={1.5} />
              </button>
            </div>

            {/* Items list */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
                  <ShoppingBag size={40} strokeWidth={1} className="text-ivory/12" />
                  <p className="text-ivory/30 text-sm font-light">Your cart is empty.</p>
                </div>
              ) : (
                <AnimatePresence initial={false}>
                  <div className="flex flex-col gap-6">
                    {items.map(item => (
                      <motion.div
                        key={item.id}
                        layout
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 30 }}
                        transition={{ duration: 0.25 }}
                        className="flex gap-4"
                      >
                        {/* Thumbnail */}
                        <div className="w-20 h-24 flex-shrink-0 bg-[#f5f3f0] overflow-hidden">
                          <img
                            src={item.product.img}
                            alt={item.product.name}
                            className="w-full h-full object-contain p-2"
                            onError={(e) => { e.target.style.opacity = '0' }}
                          />
                        </div>

                        {/* Info */}
                        <div className="flex-1 min-w-0">
                          <h4 className="text-ivory text-sm font-medium leading-snug mb-1 pr-2">{item.product.name}</h4>
                          {item.selectedSize !== 'One Size' && (
                            <p className="text-ivory/35 text-[10px] font-mono uppercase tracking-wide mb-2">
                              Size: {item.selectedSize}
                            </p>
                          )}
                          <p className="text-muted-gold text-sm font-mono mb-3">{item.product.price}</p>

                          {/* Qty controls + remove */}
                          <div className="flex items-center gap-3">
                            <div className="flex items-center border border-white/15">
                              <button
                                onClick={() => updateQty(item.id, item.qty - 1)}
                                className="w-8 h-8 flex items-center justify-center text-ivory/40 hover:text-ivory transition-colors"
                              >
                                <Minus size={11} strokeWidth={1.5} />
                              </button>
                              <span className="w-7 text-center text-ivory text-xs font-mono">{item.qty}</span>
                              <button
                                onClick={() => updateQty(item.id, item.qty + 1)}
                                className="w-8 h-8 flex items-center justify-center text-ivory/40 hover:text-ivory transition-colors"
                              >
                                <Plus size={11} strokeWidth={1.5} />
                              </button>
                            </div>
                            <button
                              onClick={() => removeItem(item.id)}
                              className="text-ivory/20 hover:text-red-400 transition-colors duration-200"
                            >
                              <Trash2 size={13} strokeWidth={1.5} />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </AnimatePresence>
              )}
            </div>

            {/* Footer — only when items exist */}
            {items.length > 0 && (
              <div className="border-t border-white/8 px-6 py-6 flex-shrink-0">
                <div className="flex items-center justify-between mb-6">
                  <span className="text-ivory/40 text-[10px] tracking-widest uppercase font-mono">Total</span>
                  <span className="text-ivory text-xl font-mono font-medium">
                    Dhs. {totalPrice.toFixed(2)}
                  </span>
                </div>

                <motion.button
                  onClick={handleCheckout}
                  disabled={checkingOut}
                  className="w-full flex items-center justify-center gap-3 bg-ivory text-warm-black text-xs tracking-widest uppercase font-semibold py-4 hover:bg-muted-gold transition-colors duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
                  whileTap={{ scale: 0.98 }}
                >
                  {checkingOut
                    ? <Loader2 size={14} className="animate-spin" />
                    : 'Proceed to Checkout →'
                  }
                </motion.button>

                <p className="text-center text-ivory/20 text-[10px] font-mono tracking-wide mt-3">
                  Secure checkout powered by Shopify
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
