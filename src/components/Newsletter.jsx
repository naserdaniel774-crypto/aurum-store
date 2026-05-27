import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { ArrowRight, Check } from 'lucide-react'

export default function Newsletter() {
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true })
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [focused, setFocused] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (email) setSubmitted(true)
  }

  return (
    <section className="py-28 lg:py-40 px-6 lg:px-12 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-muted-gold/[0.03] blur-3xl" />
      </div>

      <div ref={ref} className="max-w-3xl mx-auto text-center relative z-10">
        {/* Section label */}
        <motion.div
          className="section-label mb-6 inline-block"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          — Stay Connected
        </motion.div>

        {/* Headline */}
        <div className="overflow-hidden mb-3">
          <motion.h2
            className="heading-display text-ivory text-5xl lg:text-7xl"
            initial={{ y: '100%' }}
            animate={inView ? { y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            Join the Circle.
          </motion.h2>
        </div>

        <motion.p
          className="text-ivory/40 text-base font-light leading-relaxed mb-14"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          Early access to drops. Members-only edits. No noise.
        </motion.p>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.45 }}
        >
          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                className="flex flex-col sm:flex-row gap-0 max-w-lg mx-auto"
                exit={{ opacity: 0, y: -20 }}
              >
                <div className="relative flex-1">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onFocus={() => setFocused(true)}
                    onBlur={() => setFocused(false)}
                    placeholder="your@email.com"
                    required
                    className="w-full bg-white/5 border border-white/10 text-ivory text-sm placeholder-ivory/25 px-6 py-4 outline-none transition-all duration-300 focus:border-muted-gold/50 focus:bg-white/8"
                  />
                  <motion.div
                    className="absolute bottom-0 left-0 h-px bg-muted-gold"
                    animate={focused ? { width: '100%' } : { width: '0%' }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
                <motion.button
                  type="submit"
                  className="bg-muted-gold text-warm-black text-xs tracking-ultra uppercase font-medium px-8 py-4 flex items-center justify-center gap-2 whitespace-nowrap hover:bg-ivory transition-colors duration-300"
                  whileTap={{ scale: 0.97 }}
                  whileHover={{ gap: '12px' }}
                >
                  Join the Circle
                  <ArrowRight size={14} />
                </motion.button>
              </motion.form>
            ) : (
              <motion.div
                key="success"
                className="flex flex-col items-center gap-4 py-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <motion.div
                  className="w-14 h-14 rounded-full border border-muted-gold flex items-center justify-center"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                >
                  <Check size={22} className="text-muted-gold" strokeWidth={1.5} />
                </motion.div>
                <p className="text-ivory text-sm tracking-wide">You're in. Welcome to the circle.</p>
                <p className="text-ivory/30 text-xs font-mono">Check your inbox for a confirmation.</p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Fine print */}
          {!submitted && (
            <motion.p
              className="text-ivory/20 text-[10px] font-mono mt-5 tracking-wide"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.7 }}
            >
              No spam. Unsubscribe anytime. We respect your privacy.
            </motion.p>
          )}
        </motion.div>
      </div>
    </section>
  )
}
