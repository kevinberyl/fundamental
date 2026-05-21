import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-accent rounded flex items-center justify-center">
                <span className="text-white font-bold text-sm">F</span>
              </div>
              <span className="text-white font-display font-bold text-2xl">Furni</span>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed mb-5">
              We are a modern furniture store offering premium, handcrafted pieces that bring elegance and comfort to every home.
            </p>
            <div className="flex gap-3">
              {['facebook', 'twitter', 'instagram', 'pinterest'].map(social => (
                <motion.a
                  key={social}
                  href="#"
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-9 h-9 bg-gray-700 hover:bg-primary rounded-full flex items-center justify-center transition-colors duration-200"
                >
                  <span className="text-xs font-bold text-white capitalize">{social[0].toUpperCase()}</span>
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-base mb-5 uppercase tracking-wide">Quick Links</h3>
            <ul className="space-y-2.5">
              {[
                { label: 'Home', to: '/' },
                { label: 'Shop', to: '/shop' },
                { label: 'About Us', to: '/about' },
                { label: 'Services', to: '/services' },
                { label: 'Blog', to: '/blog' },
                { label: 'Contact', to: '/contact' },
              ].map(link => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-gray-400 hover:text-accent transition-colors flex items-center gap-1.5 group"
                  >
                    <span className="w-1.5 h-1.5 bg-primary rounded-full group-hover:bg-accent transition-colors" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-white font-semibold text-base mb-5 uppercase tracking-wide">Support</h3>
            <ul className="space-y-2.5">
              {['FAQ', 'Shipping Policy', 'Returns & Refunds', 'Order Tracking', 'Size Guide', 'Privacy Policy'].map(item => (
                <li key={item}>
                  <a href="#" className="text-sm text-gray-400 hover:text-accent transition-colors flex items-center gap-1.5 group">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full group-hover:bg-accent transition-colors" />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-white font-semibold text-base mb-5 uppercase tracking-wide">Newsletter</h3>
            <p className="text-sm text-gray-400 mb-4">Subscribe to get the latest updates, deals and offers.</p>
            <form onSubmit={e => e.preventDefault()} className="space-y-3">
              <input
                type="email"
                placeholder="Your email address"
                className="w-full bg-gray-700 border border-gray-600 text-white placeholder-gray-400 rounded px-4 py-2.5 text-sm focus:outline-none focus:border-primary transition-colors"
              />
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full bg-primary hover:bg-primary-dark text-white py-2.5 rounded text-sm font-semibold transition-colors duration-200"
              >
                Subscribe
              </motion.button>
            </form>
            {/* Contact info */}
            <div className="mt-5 space-y-2">
              <p className="text-sm text-gray-400 flex items-center gap-2">
                <span className="text-primary">📍</span>
                123 Furniture Ave, New York, NY 10001
              </p>
              <p className="text-sm text-gray-400 flex items-center gap-2">
                <span className="text-primary">📞</span>
                +1 (555) 123-4567
              </p>
              <p className="text-sm text-gray-400 flex items-center gap-2">
                <span className="text-primary">✉️</span>
                hello@furni.com
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-700">
        <div className="max-w-7xl mx-auto px-4 py-5 flex flex-col md:flex-row justify-between items-center gap-3 text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Furni. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-accent transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-accent transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-accent transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
