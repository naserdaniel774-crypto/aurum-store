import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

export default function ParallaxStory() {
  const ref = useRef(null)
  const [textRef, inView] = useInView({ threshold: 0.3, triggerOnce: true })

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const bgY = useTransform(scrollYProgress, [0, 1], ['-15%', '15%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['10%', '-10%'])
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.7, 0.5, 0.7])

  return (
    <section ref={ref} className="relative h-[85vh] min-h-[600px] overflow-hidden flex items-center justify-center">
      {/* Parallax background */}
      <motion.div
        className="absolute inset-[-20%] z-0"
        style={{ y: bgY }}
      >
        <img
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1920&q=80&fit=crop"
          alt="Story background"
          className="w-full h-full object-cover object-center"
        />
        <motion.div
          className="absolute inset-0 bg-warm-black"
          style={{ opacity: overlayOpacity }}
        />
      </motion.div>

      {/* Fine grain */}
      <div
        className="absolute inset-0 z-[1] opacity-[0.04] pointer-events-none mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: '128px',
        }}
      />

      {/* Content */}
      <motion.div
        ref={textRef}
        className="relative z-10 text-center px-6 max-w-4xl mx-auto"
        style={{ y: textY }}
      >
        <motion.div
          className="section-label mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          Our Philosophy
        </motion.div>

        <div className="overflow-hidden mb-4">
          <motion.h2
            className="heading-display text-ivory text-[clamp(2.5rem,7vw,6.5rem)] leading-[0.9]"
            initial={{ y: '100%' }}
            animate={inView ? { y: 0 } : {}}
            transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            Built for those
          </motion.h2>
        </div>
        <div className="overflow-hidden mb-10">
          <motion.h2
            className="heading-display text-muted-gold italic text-[clamp(2.5rem,7vw,6.5rem)] leading-[0.9]"
            initial={{ y: '100%' }}
            animate={inView ? { y: 0 } : {}}
            transition={{ duration: 1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            who move with purpose.
          </motion.h2>
        </div>

        <motion.p
          className="text-ivory/50 text-base lg:text-lg font-light leading-relaxed max-w-xl mx-auto mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          Every stitch, every fabric choice, every silhouette — crafted with the understanding that
          true style is effortless.
        </motion.p>

        <motion.a
          href="#"
          className="btn-outline inline-flex"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.75 }}
          whileHover={{ x: 4 }}
          whileTap={{ scale: 0.97 }}
        >
          Our Story
        </motion.a>
      </motion.div>

      {/* Decorative lines */}
      <motion.div
        className="absolute left-8 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-2 z-10"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 1, duration: 0.6 }}
      >
        <div className="w-px h-24 bg-gradient-to-b from-transparent to-muted-gold/40" />
        <span className="text-ivory/20 text-[9px] tracking-ultra uppercase font-mono [writing-mode:vertical-lr]">
          Since 2019
        </span>
        <div className="w-px h-24 bg-gradient-to-b from-muted-gold/40 to-transparent" />
      </motion.div>
    </section>
  )
}
