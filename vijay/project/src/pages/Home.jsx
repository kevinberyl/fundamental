import Hero from '../components/Hero';
import Brands from '../components/Brands';
import FeaturedProducts from '../components/FeaturedProducts';
import WhyChooseUs from '../components/WhyChooseUs';
import WeHelp from '../components/WeHelp';
import Testimonials from '../components/Testimonials';
import BlogSection from '../components/BlogSection';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

// Newsletter CTA section
function NewsletterCTA() {
  return (
    <section className="py-20 bg-gradient-to-r from-[#2d5239] to-[#3b6b4b] text-white">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-accent font-semibold text-sm uppercase tracking-widest mb-3 block">Special Offer</span>
          <h2 className="font-display text-4xl font-bold mb-4">Get 20% Off Your First Order</h2>
          <p className="text-green-200 mb-8 text-lg">
            Subscribe to our newsletter and receive exclusive deals, design tips, and early access to new collections.
          </p>
          <form onSubmit={e => e.preventDefault()} className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 px-5 py-3.5 rounded-lg bg-white/10 border border-white/20 text-white placeholder-green-300 focus:outline-none focus:border-white transition-colors"
            />
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="bg-accent hover:bg-yellow-500 text-white font-bold px-8 py-3.5 rounded-lg transition-colors whitespace-nowrap"
            >
              Subscribe Now
            </motion.button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <main>
      <Hero />
      <Brands />
      <FeaturedProducts />
      <WhyChooseUs />
      <WeHelp />
      <Testimonials />
      <BlogSection />
      <NewsletterCTA />
    </main>
  );
}
