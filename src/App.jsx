import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { CartProvider } from './context/CartContext'
import CartDrawer from './components/CartDrawer'
import AnnouncementBar from './components/AnnouncementBar'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import FeaturedCollection from './components/FeaturedCollection'
import ParallaxStory from './components/ParallaxStory'
import ComparisonSection from './components/ComparisonSection'
import ProductShowcase from './components/ProductShowcase'
import Newsletter from './components/Newsletter'
import Footer from './components/Footer'
import CollectionPage from './pages/CollectionPage'
import ContactPage from './pages/ContactPage'
import AccountPage from './pages/AccountPage'
import ProductPage from './pages/ProductPage'
import TrackPage from './pages/TrackPage'

function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedCollection />
      <ParallaxStory />
      <ComparisonSection />
      <ProductShowcase />
      <Newsletter />
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <CartProvider>
      <div className="min-h-screen bg-warm-black">
        <AnnouncementBar />
        <Navbar />
        <CartDrawer />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/collections/:slug" element={<CollectionPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/account" element={<AccountPage />} />
          <Route path="/products/:categorySlug/:productIndex" element={<ProductPage />} />
          <Route path="/track" element={<TrackPage />} />
        </Routes>
      </div>
      </CartProvider>
    </BrowserRouter>
  )
}
