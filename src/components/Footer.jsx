import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Instagram } from 'lucide-react'

const TikTokIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V9.02a8.19 8.19 0 004.78 1.52V7.1a4.84 4.84 0 01-1.01-.41z"/>
  </svg>
)

const navLinks = {
  Shop: ['New Arrivals', 'Hoodies & Jackets', 'Shoes', 'Polos', 'Pants & Shorts', 'Sweaters', 'Tees', 'Hats', 'Accessories'],
  Company: ['About', 'Sustainability', 'Careers', 'Press', 'Stores'],
  Support: ['FAQ', 'Sizing Guide', 'Shipping', 'Returns', 'Contact'],
}

export default function Footer() {
  const [ref, inView] = useInView({ threshold: 0.05, triggerOnce: true })

  return (
    <footer ref={ref} className="border-t border-white/5 pt-20 pb-10 px-6 lg:px-12 bg-warm-black">
      <div className="max-w-7xl mx-auto">
        {/* Top row */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-12 mb-20">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-2">
            <motion.div
              className="heading-display text-ivory text-4xl tracking-[0.12em] mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7 }}
            >
              AURUM
            </motion.div>
            <motion.p
              className="text-ivory/35 text-sm font-light leading-loose max-w-xs mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              Premium streetwear for those who understand that style is a quiet confidence — not a loud statement.
            </motion.p>

            {/* Social links */}
            <motion.div
              className="flex items-center gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              {[
                { icon: <Instagram size={16} strokeWidth={1.5} />, label: 'Instagram' },
                { icon: <TikTokIcon />, label: 'TikTok' },
              ].map(({ icon, label }) => (
                <motion.a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-10 h-10 border border-white/10 flex items-center justify-center text-ivory/40 hover:text-ivory hover:border-muted-gold/50 transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {icon}
                </motion.a>
              ))}
              <span className="text-ivory/20 text-[10px] font-mono tracking-widest ml-2">@aurumclothing</span>
            </motion.div>
          </div>

          {/* Nav columns */}
          {Object.entries(navLinks).map(([group, links], gi) => (
            <div key={group}>
              <motion.p
                className="section-label mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: gi * 0.08 + 0.2 }}
              >
                {group}
              </motion.p>
              <ul className="flex flex-col gap-3">
                {links.map((link, li) => (
                  <motion.li
                    key={link}
                    initial={{ opacity: 0, x: -10 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: li * 0.05 + gi * 0.08 + 0.3 }}
                  >
                    <a
                      href="#"
                      className="text-ivory/35 text-sm font-light hover:text-ivory transition-colors duration-300"
                    >
                      {link}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <motion.div
          className="h-px bg-white/5 mb-8"
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : {}}
          transition={{ duration: 1, delay: 0.5 }}
        />

        {/* Bottom row */}
        <motion.div
          className="flex flex-col md:flex-row items-center justify-between gap-4 text-ivory/20 text-[11px] font-mono tracking-wide"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
        >
          <p>© 2026 AURUM. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-ivory/50 transition-colors duration-300">Privacy Policy</a>
            <a href="#" className="hover:text-ivory/50 transition-colors duration-300">Terms of Use</a>
            <a href="#" className="hover:text-ivory/50 transition-colors duration-300">Cookie Settings</a>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
