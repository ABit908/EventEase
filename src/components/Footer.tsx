import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Footer = () => {
  const footerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "end end"]
  });

  const titleScale = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.5], [0, 1]);
  const footerLinks = {
    Product: [
      'Browse Vendors',
      'Pricing',
      'How it Works',
      'Security'
    ],
    Categories: [
      'Birthday Parties',
      'Weddings',
      'Corporate Events',
      'Funeral Services',
      'Emergency Services'
    ],
    Company: [
      'About Us',
      'Careers',
      'Press',
      'Blog',
      'Contact'
    ],
    Support: [
      'Help Center',
      'Vendor Support',
      'Safety Guidelines',
      'Community Forum'
    ]
  };

  return (
    <footer ref={footerRef} className="section-dark border-t border-white/10 relative overflow-hidden">
      {/* Rejouice-style massive footer typography */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        style={{ scale: titleScale, opacity: titleOpacity }}
      >
        <motion.h2 
          className="text-[20rem] lg:text-[30rem] font-black text-white/5 select-none"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 2 }}
        >
          EVENTEASE
        </motion.h2>
      </motion.div>

      <div className="section-container relative z-10">
        {/* Main Footer Content */}
        <div className="py-16 border-b border-white/10">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Brand Section */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="lg:col-span-2"
            >
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-white mb-3">EventEase</h3>
                <p className="text-white/70 leading-relaxed max-w-md">
                  Transforming event planning with verified vendors, transparent pricing, 
                  and seamless booking experiences. From birthdays to corporate events, 
                  we make every celebration effortless.
                </p>
              </div>

              {/* Contact Info */}
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3">
                  <span className="text-white/60">📧</span>
                  <span className="text-white/80">hello@eventease.in</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-white/60">📱</span>
                  <span className="text-white/80">+91 98765 43210</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-white/60">📍</span>
                  <span className="text-white/80">Mumbai, India</span>
                </div>
              </div>

              {/* Social Links */}
              <div className="flex gap-4">
                {['LinkedIn', 'Twitter', 'Instagram', 'Facebook'].map((social) => (
                  <motion.a
                    key={social}
                    href="#"
                    whileHover={{ scale: 1.1, y: -2 }}
                    className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors"
                  >
                    <span className="text-white/80 text-sm">{social[0]}</span>
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Links Sections */}
            {Object.entries(footerLinks).map(([category, links], categoryIndex) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: categoryIndex * 0.1 }}
                viewport={{ once: true }}
              >
                <h4 className="font-semibold text-white mb-4">{category}</h4>
                <ul className="space-y-3">
                  {links.map((link, linkIndex) => (
                    <motion.li
                      key={link}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ 
                        delay: categoryIndex * 0.1 + linkIndex * 0.05 + 0.3 
                      }}
                      viewport={{ once: true }}
                    >
                      <a
                        href="#"
                        className="text-white/70 hover:text-white transition-colors text-sm"
                      >
                        {link}
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Newsletter Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="py-12 border-b border-white/10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-heading font-bold text-white mb-3">
                Stay Updated
              </h3>
              <p className="text-white/70">
                Get the latest updates on new vendors, special offers, and event planning tips.
              </p>
            </div>
            
            <div className="flex gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/60 focus:outline-none focus:border-white/40"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary px-6"
              >
                Subscribe
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="py-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-white/60 text-sm">
              © 2024 EventEase. All rights reserved.
            </div>
            
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-white/60 hover:text-white transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-white/60 hover:text-white transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-white/60 hover:text-white transition-colors">
                Cookie Policy
              </a>
            </div>
          </div>
        </motion.div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="py-6 border-t border-white/10"
        >
          <div className="flex flex-wrap justify-center items-center gap-8 text-white/60 text-sm">
            <div className="flex items-center gap-2">
              <span>🔒</span>
              <span>SSL Secured</span>
            </div>
            <div className="flex items-center gap-2">
              <span>✓</span>
              <span>Verified Vendors</span>
            </div>
            <div className="flex items-center gap-2">
              <span>🛡️</span>
              <span>Payment Protected</span>
            </div>
            <div className="flex items-center gap-2">
              <span>📞</span>
              <span>24/7 Support</span>
            </div>
            <div className="flex items-center gap-2">
              <span>⚡</span>
              <span>Instant Booking</span>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;