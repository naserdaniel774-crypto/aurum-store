import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowLeft, User, Package, Heart, LogOut, Eye, EyeOff } from 'lucide-react'
import Footer from '../components/Footer'

// ─── MOCK STATE ──────────────────────────────────────────────────────────────
// In a real app this would connect to Shopify Customer API / your backend
const TABS = ['Profile', 'My Orders', 'Wishlist']

function InputField({ label, type = 'text', value, onChange, placeholder }) {
  const [show, setShow] = useState(false)
  const isPassword = type === 'password'
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-ivory/40 text-[10px] tracking-widest uppercase font-mono">{label}</label>
      <div className="relative">
        <input
          type={isPassword && !show ? 'password' : 'text'}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="w-full bg-transparent border border-white/12 text-ivory text-sm font-light px-4 py-3.5 placeholder-ivory/20 focus:outline-none focus:border-muted-gold/60 transition-colors duration-300 pr-10"
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShow(s => !s)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-ivory/30 hover:text-ivory/60 transition-colors"
          >
            {show ? <EyeOff size={14} strokeWidth={1.5} /> : <Eye size={14} strokeWidth={1.5} />}
          </button>
        )}
      </div>
    </div>
  )
}

// ─── LOGIN / REGISTER FORM ────────────────────────────────────────────────────
function AuthPanel({ onLogin }) {
  const [mode, setMode] = useState('login') // 'login' | 'register'
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' })

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    onLogin({ name: form.name || 'Guest', email: form.email })
  }

  return (
    <motion.div
      className="max-w-md mx-auto"
      key={mode}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Toggle */}
      <div className="flex border border-white/10 mb-10">
        {['login', 'register'].map(m => (
          <button
            key={m}
            onClick={() => setMode(m)}
            className={`flex-1 py-3 text-[10px] tracking-widest uppercase font-mono transition-all duration-300 ${
              mode === m ? 'bg-muted-gold text-warm-black font-semibold' : 'text-ivory/40 hover:text-ivory'
            }`}
          >
            {m === 'login' ? 'Sign In' : 'Create Account'}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        {mode === 'register' && (
          <InputField label="Full Name" value={form.name} onChange={set('name')} placeholder="Your name" />
        )}
        <InputField label="Email" type="email" value={form.email} onChange={set('email')} placeholder="your@email.com" />
        <InputField label="Password" type="password" value={form.password} onChange={set('password')} placeholder="••••••••" />
        {mode === 'register' && (
          <InputField label="Confirm Password" type="password" value={form.confirm} onChange={set('confirm')} placeholder="••••••••" />
        )}

        {mode === 'login' && (
          <div className="text-right">
            <button type="button" className="text-ivory/30 text-[11px] font-mono hover:text-muted-gold transition-colors">
              Forgot password?
            </button>
          </div>
        )}

        <motion.button
          type="submit"
          className="w-full bg-ivory text-warm-black text-xs tracking-widest uppercase font-semibold py-4 hover:bg-muted-gold transition-colors duration-300 mt-2"
          whileTap={{ scale: 0.98 }}
        >
          {mode === 'login' ? 'Sign In' : 'Create Account'}
        </motion.button>
      </form>
    </motion.div>
  )
}

// ─── PROFILE TAB ─────────────────────────────────────────────────────────────
function ProfileTab({ user, onLogout }) {
  const [saved, setSaved] = useState(false)

  return (
    <div className="max-w-md">
      <div className="flex items-center gap-4 mb-10 p-5 border border-white/8">
        <div className="w-14 h-14 bg-muted-gold/20 border border-muted-gold/30 flex items-center justify-center">
          <User size={22} strokeWidth={1.5} className="text-muted-gold" />
        </div>
        <div>
          <p className="text-ivory font-medium">{user.name}</p>
          <p className="text-ivory/35 text-sm font-mono">{user.email}</p>
        </div>
      </div>

      <div className="flex flex-col gap-5 mb-8">
        <InputField label="Full Name" value={user.name} onChange={() => {}} placeholder="Your name" />
        <InputField label="Email" value={user.email} onChange={() => {}} placeholder="your@email.com" />
        <InputField label="Phone" value="" onChange={() => {}} placeholder="+971 50 000 0000" />
        <InputField label="New Password" type="password" value="" onChange={() => {}} placeholder="Leave blank to keep current" />
      </div>

      <div className="flex items-center gap-3">
        <motion.button
          onClick={() => { setSaved(true); setTimeout(() => setSaved(false), 2000) }}
          className="flex-1 bg-ivory text-warm-black text-xs tracking-widest uppercase font-semibold py-4 hover:bg-muted-gold transition-colors duration-300"
          whileTap={{ scale: 0.98 }}
        >
          {saved ? '✓ Saved' : 'Save Changes'}
        </motion.button>
        <motion.button
          onClick={onLogout}
          className="w-12 h-12 border border-white/12 flex items-center justify-center text-ivory/35 hover:text-red-400 hover:border-red-400/30 transition-colors duration-300"
          whileTap={{ scale: 0.95 }}
          title="Sign out"
        >
          <LogOut size={15} strokeWidth={1.5} />
        </motion.button>
      </div>
    </div>
  )
}

// ─── ORDERS TAB ──────────────────────────────────────────────────────────────
function OrdersTab() {
  return (
    <div className="max-w-lg">
      <div className="flex flex-col items-center justify-center py-20 border border-white/8 text-center">
        <Package size={32} strokeWidth={1} className="text-ivory/20 mb-4" />
        <p className="text-ivory/40 text-sm font-light mb-2">No orders yet.</p>
        <Link
          to="/#collection"
          className="text-muted-gold text-[11px] tracking-widest uppercase font-mono hover:text-ivory transition-colors mt-2"
        >
          Start shopping →
        </Link>
      </div>
    </div>
  )
}

// ─── WISHLIST TAB ─────────────────────────────────────────────────────────────
function WishlistTab() {
  return (
    <div className="max-w-lg">
      <div className="flex flex-col items-center justify-center py-20 border border-white/8 text-center">
        <Heart size={32} strokeWidth={1} className="text-ivory/20 mb-4" />
        <p className="text-ivory/40 text-sm font-light mb-2">Your wishlist is empty.</p>
        <Link
          to="/#collection"
          className="text-muted-gold text-[11px] tracking-widest uppercase font-mono hover:text-ivory transition-colors mt-2"
        >
          Browse the collection →
        </Link>
      </div>
    </div>
  )
}

// ─── PAGE ─────────────────────────────────────────────────────────────────────
export default function AccountPage() {
  const [user, setUser] = useState(null) // null = not logged in
  const [activeTab, setActiveTab] = useState('Profile')

  const tabContent = {
    Profile:   <ProfileTab user={user} onLogout={() => setUser(null)} />,
    'My Orders': <OrdersTab />,
    Wishlist:  <WishlistTab />,
  }

  return (
    <div className="min-h-screen bg-warm-black">
      {/* Hero */}
      <div className="relative pt-32 pb-14 px-6 lg:px-12 border-b border-white/5">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-10"
          >
            <Link
              to="/"
              className="flex items-center gap-2 text-ivory/35 text-[11px] tracking-widest uppercase font-mono hover:text-muted-gold transition-colors duration-300 w-fit"
            >
              <ArrowLeft size={12} strokeWidth={1.5} /> Back
            </Link>
          </motion.div>

          <motion.p
            className="text-muted-gold text-[10px] tracking-widest uppercase font-mono mb-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            — My Account
          </motion.p>
          <motion.h1
            className="heading-display text-ivory text-5xl lg:text-7xl leading-none"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            {user ? `Hey, ${user.name.split(' ')[0]}.` : 'Welcome.'}
          </motion.h1>
        </div>
      </div>

      {/* Content */}
      <section className="py-16 px-6 lg:px-12 max-w-4xl mx-auto">
        {!user ? (
          <AuthPanel onLogin={(u) => setUser(u)} />
        ) : (
          <>
            {/* Tab bar */}
            <div className="flex border-b border-white/8 mb-12 overflow-x-auto scrollbar-hide">
              {TABS.map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`relative flex-shrink-0 px-6 py-4 text-[11px] tracking-widest uppercase font-mono transition-colors duration-300 ${
                    activeTab === tab ? 'text-ivory' : 'text-ivory/30 hover:text-ivory/60'
                  }`}
                >
                  {tab}
                  {activeTab === tab && (
                    <motion.span
                      layoutId="tab-line"
                      className="absolute bottom-0 left-0 right-0 h-px bg-muted-gold"
                      transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                    />
                  )}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                {tabContent[activeTab]}
              </motion.div>
            </AnimatePresence>
          </>
        )}
      </section>

      <Footer />
    </div>
  )
}
