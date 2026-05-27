import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowLeft, Plus, Minus, Truck, RotateCcw, CreditCard } from 'lucide-react'
import Footer from '../components/Footer'

// ─── FAQ DATA ────────────────────────────────────────────────────────────────
const faqSections = [
  {
    id: 'shipping',
    icon: Truck,
    title: 'Shipping & Delivery',
    items: [
      {
        q: 'How long does shipping take?',
        a: 'Shipping usually takes 7–15 business days, depending on your location. You\'ll receive a tracking link as soon as your order is dispatched.',
      },
      {
        q: 'How much does shipping cost?',
        a: 'We offer free worldwide shipping on all orders. No hidden fees at checkout.',
      },
      {
        q: 'When will my tracking link update?',
        a: 'Tracking links may take 3–5 business days to update after your order has been shipped. Don\'t worry — your package is on its way. Once your order has shipped, you will receive an email with further information.',
      },
      {
        q: 'What happens if my package is lost?',
        a: 'If your package is lost in transit, we will resend your order free of charge or issue a full refund. Please contact our support team for assistance.',
      },
      {
        q: 'I entered a wrong address — what should I do?',
        a: 'If your order hasn\'t shipped yet, reach out to us immediately so we can correct it. Once an order has been shipped, we unfortunately can\'t change the address.',
      },
    ],
  },
  {
    id: 'returns',
    icon: RotateCcw,
    title: 'Returns & Exchanges',
    items: [
      {
        q: 'What is our return policy?',
        a: 'We accept returns within 30 days of delivery. Items must be unworn, unwashed, and in original packaging.',
      },
      {
        q: 'How do I return an item?',
        a: 'Simply contact our support team with your order number, and we\'ll provide you with the return instructions. Please note that return shipping costs are the customer\'s responsibility.',
      },
      {
        q: 'I received the wrong item — what should I do?',
        a: 'If we sent the wrong item, please contact us right away with photos. We\'ll ship you the correct product immediately at no extra cost.',
      },
      {
        q: 'My items arrived damaged — what should I do?',
        a: 'If your order arrives damaged, send us photos within 48 hours of delivery. We\'ll arrange a replacement or refund.',
      },
      {
        q: 'How long does it take to process a refund?',
        a: 'Refunds are usually processed within 2–3 business days once we receive your return.',
      },
    ],
  },
  {
    id: 'orders',
    icon: CreditCard,
    title: 'Orders & Payments',
    items: [
      {
        q: 'What payment methods does AURUM accept?',
        a: 'We accept all major payment methods including Visa, MasterCard, American Express, Apple Pay, and Google Pay.',
      },
      {
        q: 'Can I pay in my local currency?',
        a: 'Yes — prices are displayed in your local currency automatically at checkout.',
      },
      {
        q: 'Is it safe to order from us?',
        a: 'Absolutely. We use SSL encryption and secure payment gateways to keep your information safe.',
      },
      {
        q: 'Can I cancel or change my order?',
        a: 'Orders can be cancelled or changed within 12 hours of purchase. After that, they are already being processed and can\'t be modified.',
      },
      {
        q: "I didn't receive a confirmation email.",
        a: "Please check your spam/junk folder first. If you still can't find it, contact us with your full name and order number, and we'll resend the confirmation.",
      },
    ],
  },
]

// ─── ACCORDION ITEM ───────────────────────────────────────────────────────────
function AccordionItem({ q, a, isOpen, onToggle }) {
  return (
    <div className="border-b border-white/8">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between py-5 text-left group"
      >
        <span className={`text-sm font-medium leading-snug transition-colors duration-300 pr-6 ${isOpen ? 'text-ivory' : 'text-ivory/70 group-hover:text-ivory'}`}>
          {q}
        </span>
        <span className={`flex-shrink-0 w-5 h-5 flex items-center justify-center transition-colors duration-300 ${isOpen ? 'text-muted-gold' : 'text-ivory/30 group-hover:text-ivory/60'}`}>
          {isOpen ? <Minus size={14} strokeWidth={1.5} /> : <Plus size={14} strokeWidth={1.5} />}
        </span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="text-ivory/45 text-sm font-light leading-relaxed pb-5">
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

// ─── FAQ SECTION ─────────────────────────────────────────────────────────────
function FaqSection({ section, sectionIndex }) {
  const [openIndex, setOpenIndex] = useState(null)
  const Icon = section.icon

  const toggle = (i) => setOpenIndex(openIndex === i ? null : i)

  return (
    <motion.div
      className="mb-14 last:mb-0"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: sectionIndex * 0.1, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Section header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-8 h-8 border border-muted-gold/30 flex items-center justify-center">
          <Icon size={14} strokeWidth={1.5} className="text-muted-gold" />
        </div>
        <h2 className="heading-display text-ivory text-2xl lg:text-3xl">{section.title}</h2>
      </div>

      <div className="border-t border-white/8">
        {section.items.map((item, i) => (
          <AccordionItem
            key={i}
            q={item.q}
            a={item.a}
            isOpen={openIndex === i}
            onToggle={() => toggle(i)}
          />
        ))}
      </div>
    </motion.div>
  )
}

const WHATSAPP_NUMBER = '971503453805' // +971 50 345 3805

// ─── CONTACT FORM ─────────────────────────────────────────────────────────────
function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })

  const handleChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    const text = [
      `👋 Hi AURUM, I need some help.`,
      ``,
      `🙋 Name: ${form.name}`,
      form.email  ? `📧 Email: ${form.email}`        : null,
      form.phone  ? `📞 Phone: ${form.phone}`         : null,
      ``,
      `💬 ${form.message}`,
    ].filter(line => line !== null).join('\n')

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <motion.div
      className="mt-24 border-t border-white/8 pt-20"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="text-center mb-12">
        <p className="text-muted-gold text-[10px] tracking-widest uppercase font-mono mb-3">— Get In Touch</p>
        <h2 className="heading-display text-ivory text-4xl lg:text-5xl">Still Need Help?</h2>
        <p className="text-ivory/35 text-sm font-light mt-4 max-w-sm mx-auto leading-relaxed">
          Our team typically replies within 24 hours.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="max-w-lg mx-auto flex flex-col gap-4">
        {/* Name + Email row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            type="text"
            name="name"
            required
            placeholder="Name *"
            value={form.name}
            onChange={handleChange}
            className="w-full bg-transparent border border-white/12 text-ivory text-sm font-light px-4 py-3.5 placeholder-ivory/25 focus:outline-none focus:border-muted-gold/60 transition-colors duration-300"
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            className="w-full bg-transparent border border-white/12 text-ivory text-sm font-light px-4 py-3.5 placeholder-ivory/25 focus:outline-none focus:border-muted-gold/60 transition-colors duration-300"
          />
        </div>

        {/* Phone */}
        <input
          type="tel"
          name="phone"
          placeholder="Phone number"
          value={form.phone}
          onChange={handleChange}
          className="w-full bg-transparent border border-white/12 text-ivory text-sm font-light px-4 py-3.5 placeholder-ivory/25 focus:outline-none focus:border-muted-gold/60 transition-colors duration-300"
        />

        {/* Message */}
        <textarea
          name="message"
          required
          rows={5}
          placeholder="How can we help? *"
          value={form.message}
          onChange={handleChange}
          className="w-full bg-transparent border border-white/12 text-ivory text-sm font-light px-4 py-3.5 placeholder-ivory/25 focus:outline-none focus:border-muted-gold/60 transition-colors duration-300 resize-none"
        />

        {/* WhatsApp submit */}
        <motion.button
          type="submit"
          className="w-full flex items-center justify-center gap-3 bg-[#25D366] text-white text-xs tracking-widest uppercase font-semibold py-4 hover:bg-[#1ebe5c] transition-colors duration-300 mt-1"
          whileTap={{ scale: 0.98 }}
        >
          {/* WhatsApp SVG icon */}
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
          Chat on WhatsApp
        </motion.button>

        <p className="text-center text-ivory/20 text-[10px] font-mono tracking-wide">
          Opens WhatsApp with your message pre-filled
        </p>
      </form>
    </motion.div>
  )
}

// ─── PAGE ─────────────────────────────────────────────────────────────────────
export default function ContactPage() {
  return (
    <div className="min-h-screen bg-warm-black">
      {/* Hero */}
      <div className="relative pt-32 pb-14 px-6 lg:px-12 border-b border-white/5">
        <div className="max-w-4xl mx-auto">
          <motion.div
            className="flex items-center gap-3 mb-10"
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link
              to="/"
              className="flex items-center gap-2 text-ivory/35 text-[11px] tracking-widest uppercase font-mono hover:text-muted-gold transition-colors duration-300"
            >
              <ArrowLeft size={12} strokeWidth={1.5} />
              Back
            </Link>
          </motion.div>

          <motion.p
            className="text-muted-gold text-[10px] tracking-widest uppercase font-mono mb-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            — Support
          </motion.p>
          <motion.h1
            className="heading-display text-ivory text-5xl lg:text-7xl leading-none mb-4"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            Help Centre
          </motion.h1>
          <motion.p
            className="text-ivory/35 text-sm font-light leading-relaxed max-w-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Find answers to common questions below, or reach out to our team directly.
          </motion.p>
        </div>
      </div>

      {/* FAQ content */}
      <section className="py-20 px-6 lg:px-12 max-w-4xl mx-auto">
        {faqSections.map((section, i) => (
          <FaqSection key={section.id} section={section} sectionIndex={i} />
        ))}

        <ContactForm />
      </section>

      <Footer />
    </div>
  )
}
