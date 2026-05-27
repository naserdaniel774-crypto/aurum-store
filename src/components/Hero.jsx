import React, { useRef, useEffect, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown } from 'lucide-react'

export default function Hero() {
  const ref = useRef(null)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  // Parallax transforms
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '40%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.08])

  useEffect(() => {
    const handleMouse = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20
      const y = (e.clientY / window.innerHeight - 0.5) * 20
      setMousePos({ x, y })
    }
    window.addEventListener('mousemove', handleMouse)
    return () => window.removeEventListener('mousemove', handleMouse)
  }, [])

  return (
    <section ref={ref} className="relative h-screen min-h-[700px] overflow-hidden flex items-center">
      {/* Background image with deep parallax */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{ y: bgY, scale }}
      >
        <motion.div
          className="absolute inset-0"
          animate={{
            x: mousePos.x * 0.4,
            y: mousePos.y * 0.4,
          }}
          transition={{ type: 'spring', stiffness: 30, damping: 20 }}
        >
          <img
            src="https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=1920&q=80&fit=crop"
            alt="Elegant man in blazer"
            className="w-full h-full object-cover object-center"
            style={{ transform: 'scale(1.05)' }}
          />
          {/* Minimal overlay — image shows as-is, only slight bottom fade for text */}
          <div className="absolute inset-0 bg-gradient-to-t from-warm-black/70 via-transparent to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-b from-warm-black/20 via-transparent to-transparent" />
        </motion.div>
      </motion.div>

      {/* Grain texture overlay */}
      <div
        className="absolute inset-0 z-[1] opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '128px',
        }}
      />

      {/* Foreground content — bottom left, image stays dominant */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 z-10 px-6 lg:px-16 pb-14 lg:pb-20"
        style={{ y: textY, opacity }}
      >
        <div className="max-w-2xl">
          {/* Label */}
          <motion.div
            className="section-label mb-8 flex items-center gap-3"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <span className="w-8 h-px bg-muted-gold" />
            Trusted by thousands across the GCC
          </motion.div>

          {/* Main headline */}
          <div className="overflow-hidden mb-6">
            <motion.h1
              className="heading-display text-ivory text-[clamp(4rem,9vw,8rem)] leading-[0.9]"
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              Timeless
            </motion.h1>
          </div>
          <div className="overflow-hidden mb-10">
            <motion.h1
              className="heading-display text-ivory/20 text-[clamp(4rem,9vw,8rem)] leading-[0.9] italic"
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              by Nature.
            </motion.h1>
          </div>

          {/* Subtext */}
          <motion.p
            className="text-ivory/55 text-base lg:text-lg font-light leading-relaxed max-w-md mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
          >
            Premium essentials designed for confidence, comfort, and quiet luxury.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1 }}
          >
            <motion.a
              href="#collection"
              className="btn-primary"
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.98 }}
            >
              Shop Collection
              <span className="ml-1">→</span>
            </motion.a>
            <motion.a
              href="#lookbook"
              className="btn-outline"
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.98 }}
            >
              Explore Lookbook
            </motion.a>
          </motion.div>
        </div>
      </motion.div>

      {/* Vertical text right side */}
      <motion.div
        className="absolute right-8 top-1/2 -translate-y-1/2 z-10 hidden lg:flex flex-col items-center gap-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        style={{ opacity }}
      >
        <span className="text-ivory/30 text-[10px] tracking-ultra uppercase font-mono [writing-mode:vertical-lr]">
          Scroll to explore
        </span>
        <motion.div
          className="w-px h-16 bg-gradient-to-b from-muted-gold to-transparent"
          animate={{ scaleY: [1, 0.5, 1] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
        />
      </motion.div>

      {/* Scroll indicator bottom */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        style={{ opacity }}
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
        >
          <ArrowDown size={16} className="text-ivory/30" strokeWidth={1.5} />
        </motion.div>
      </motion.div>
    </section>
  )
}
