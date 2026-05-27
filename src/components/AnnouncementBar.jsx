import { motion } from 'framer-motion'

export default function AnnouncementBar() {
  return (
    <motion.div
      className="fixed top-0 left-0 right-0 z-[60] h-9 bg-[#111009] border-b border-white/6 flex items-center justify-center overflow-hidden"
      initial={{ y: -36, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <p className="text-[9px] tracking-widest uppercase font-mono text-ivory/45 text-center px-4">
        7–11 Day Shipping Across The GCC
      </p>
    </motion.div>
  )
}
