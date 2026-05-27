import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowLeft, Package } from 'lucide-react'
import Footer from '../components/Footer'

const WHATSAPP_NUMBER = '971503453805'

export default function TrackPage() {
  const [form, setForm]       = useState({ name: '', ref: '' })
  const [submitted, setSubmitted] = useState(false)

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    const lines = [
      `📦 Hi AURUM, I'd like to check the status of my order.`,
      ``,
      `👤 Name: ${form.name}`,
      form.ref ? `🔢 Order reference: ${form.ref}` : null,
      ``,
      `Could you please provide an update? Thank you!`,
    ].filter(l => l !== null).join('\n')

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines)}`,
      '_blank', 'noopener,noreferrer'
    )
    setSubmitted(true)
  }

  return (
    <div className="min-h-screen bg-warm-black">

      {/* ── Hero ── */}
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
            — Order Status
          </motion.p>
          <motion.h1
            className="heading-display text-ivory text-5xl lg:text-7xl leading-none mb-4"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            Track Order
          </motion.h1>
          <motion.p
            className="text-ivory/35 text-sm font-light leading-relaxed max-w-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Enter your details below and we'll send you an update via WhatsApp.
          </motion.p>
        </div>
      </div>

      {/* ── Form ── */}
      <section className="py-20 px-6 lg:px-12 max-w-4xl mx-auto">
        <motion.div
          className="max-w-md"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Icon */}
          <div className="w-14 h-14 border border-muted-gold/30 flex items-center justify-center mb-10">
            <Package size={22} strokeWidth={1} className="text-muted-gold" />
          </div>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">

              {/* Name */}
              <div className="flex flex-col gap-1.5">
                <label className="text-ivory/40 text-[10px] tracking-widest uppercase font-mono">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={set('name')}
                  placeholder="The name you ordered under"
                  className="w-full bg-transparent border border-white/12 text-ivory text-sm font-light px-4 py-3.5 placeholder-ivory/20 focus:outline-none focus:border-muted-gold/60 transition-colors duration-300"
                />
              </div>

              {/* Order ref */}
              <div className="flex flex-col gap-1.5">
                <label className="text-ivory/40 text-[10px] tracking-widest uppercase font-mono">
                  Order Reference <span className="text-ivory/20 normal-case tracking-normal">(optional)</span>
                </label>
                <input
                  type="text"
                  value={form.ref}
                  onChange={set('ref')}
                  placeholder="e.g. #1042 or the product name"
                  className="w-full bg-transparent border border-white/12 text-ivory text-sm font-light px-4 py-3.5 placeholder-ivory/20 focus:outline-none focus:border-muted-gold/60 transition-colors duration-300"
                />
              </div>

              {/* Submit */}
              <motion.button
                type="submit"
                className="w-full flex items-center justify-center gap-3 bg-[#25D366] text-white text-xs tracking-widest uppercase font-semibold py-4 hover:bg-[#1ebe5c] transition-colors duration-300 mt-2"
                whileTap={{ scale: 0.98 }}
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 flex-shrink-0">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Check Status via WhatsApp
              </motion.button>

              <p className="text-ivory/20 text-[10px] font-mono tracking-wide text-center">
                Opens WhatsApp with your details pre-filled
              </p>
            </form>
          ) : (
            <motion.div
              className="flex flex-col items-start gap-6"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <div className="border border-muted-gold/30 p-5 w-full">
                <p className="text-muted-gold text-[10px] tracking-widest uppercase font-mono mb-2">Message Sent</p>
                <p className="text-ivory text-sm font-light leading-relaxed">
                  Your request has been sent. We typically reply within a few hours.
                </p>
              </div>
              <button
                onClick={() => setSubmitted(false)}
                className="text-ivory/35 text-[11px] tracking-widest uppercase font-mono hover:text-muted-gold transition-colors duration-300"
              >
                ← Track another order
              </button>
            </motion.div>
          )}
        </motion.div>
      </section>

      <Footer />
    </div>
  )
}
