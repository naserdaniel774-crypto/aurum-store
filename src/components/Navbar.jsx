import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingBag, Search, Menu, X, User } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { totalItems, setIsOpen: openCart } = useCart()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { label: 'Home',        href: '/' },
    { label: 'Shop All',    href: '/#collection' },
    { label: 'Contact',     href: '/contact' },
    { label: 'Track Order', href: '/track' },
  ]

  return (
    <>
      <motion.nav
        className={`fixed top-9 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'bg-warm-black/95 backdrop-blur-md border-b border-white/5' : 'bg-transparent'
        }`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 h-20 flex items-center justify-between">
          {/* Logo */}
          <motion.div
            className="heading-display text-ivory text-2xl tracking-[0.15em]"
            whileHover={{ letterSpacing: '0.2em' }}
            transition={{ duration: 0.3 }}
          >
            AURUM
          </motion.div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            {links.map(({ label, href }) => (
              <motion.div key={label} whileHover={{ y: -1 }}>
                <Link
                  to={href}
                  className="text-ivory/60 text-xs tracking-widest uppercase font-medium hover:text-ivory transition-colors duration-300 relative group inline-block"
                >
                  {label}
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-muted-gold group-hover:w-full transition-all duration-300" />
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Icons */}
          <div className="flex items-center gap-5">
            <motion.button
              className="text-ivory/60 hover:text-ivory transition-colors duration-300"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <Search size={18} strokeWidth={1.5} />
            </motion.button>
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
              <Link
                to="/account"
                className="text-ivory/60 hover:text-ivory transition-colors duration-300 flex items-center"
              >
                <User size={18} strokeWidth={1.5} />
              </Link>
            </motion.div>
            <motion.button
              onClick={() => openCart(true)}
              className="text-ivory/60 hover:text-ivory transition-colors duration-300 relative"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <ShoppingBag size={18} strokeWidth={1.5} />
              {totalItems > 0 && (
                <motion.span
                  key={totalItems}
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-muted-gold rounded-full text-warm-black text-[9px] font-bold flex items-center justify-center"
                >
                  {totalItems > 9 ? '9+' : totalItems}
                </motion.span>
              )}
            </motion.button>
            <motion.button
              className="md:hidden text-ivory/60 hover:text-ivory transition-colors duration-300"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setMenuOpen(true)}
            >
              <Menu size={20} strokeWidth={1.5} />
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-[100] bg-warm-black flex flex-col"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center justify-between px-6 h-20 border-b border-white/5">
              <div className="heading-display text-ivory text-2xl tracking-[0.15em]">AURUM</div>
              <button onClick={() => setMenuOpen(false)} className="text-ivory/60 hover:text-ivory">
                <X size={22} strokeWidth={1.5} />
              </button>
            </div>
            <div className="flex flex-col gap-8 p-10 mt-8">
              {links.map(({ label, href }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 + 0.1 }}
                >
                  <Link
                    to={href}
                    className="heading-display text-ivory text-4xl block"
                    onClick={() => setMenuOpen(false)}
                  >
                    {label}
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
