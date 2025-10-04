import React from 'react';
import { motion } from 'framer-motion';

const CTA = () => {
  return (
    <div className="relative">
      {/* Dark CTA Section */}
      <section className="section-dark section-padding relative overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <svg
            className="w-full h-full"
            viewBox="0 0 1440 600"
            fill="none"
            preserveAspectRatio="xMidYMid slice"
          >
            <motion.path
              d="M0 300 C 360 150, 720 450, 1080 300 C 1200 250, 1320 350, 1440 300 L1440 600 L0 600 Z"
              fill="rgba(255,255,255,0.02)"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              transition={{ duration: 2, ease: "easeOut" }}
              viewport={{ once: true }}
            />
          </svg>
        </div>

        <div className="section-container relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-section text-white mb-6">
                Ready to Transform Your Event Experience?
              </h2>
              <p className="text-body-lg text-white/80 mb-8 leading-relaxed">
                Join thousands of customers who've discovered stress-free event planning. 
                Browse verified vendors, compare packages, and book instantly.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-8">
                <motion.button
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-primary text-lg px-10 py-4"
                >
                  Find Your Perfect Vendor
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-secondary text-lg px-10 py-4"
                >
                  Schedule a Demo
                </motion.button>
              </div>

              <div className="flex flex-col sm:flex-row justify-center items-center gap-8 text-white/60">
                <span className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full" />
                  Free for customers
                </span>
                <span className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-400 rounded-full" />
                  Instant booking
                </span>
                <span className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-purple-400 rounded-full" />
                  24/7 support
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* White CTA Section */}
      <section className="section-light section-padding">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-section text-black mb-6">
                Are You a Vendor?
                <br />
                Grow Your Business
              </h2>
              <p className="text-body-lg text-black/70 mb-8 leading-relaxed">
                Join our verified vendor network and reach thousands of customers 
                actively looking for your services. No upfront costs, pay only when you book.
              </p>
              
              <div className="space-y-4 mb-8">
                {[
                  "Get quality leads from verified customers",
                  "Secure payments with escrow protection", 
                  "Build your reputation with reviews",
                  "Access advanced vendor dashboard"
                ].map((benefit, index) => (
                  <motion.div
                    key={benefit}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 + 0.3 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-5 h-5 bg-black rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-xs">✓</span>
                    </div>
                    <span className="text-black/80">{benefit}</span>
                  </motion.div>
                ))}
              </div>

              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="btn-dark text-lg px-10 py-4"
              >
                Join as Vendor
              </motion.button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="relative"
            >
              {/* Vendor dashboard mockup */}
              <div className="bg-white rounded-2xl shadow-elegant border border-black/10 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-bold text-black">Vendor Dashboard</h3>
                  <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs">
                    Active
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-black/5 rounded-xl p-4 text-center">
                    <div className="text-2xl font-bold text-black">24</div>
                    <div className="text-black/60 text-sm">New Leads</div>
                  </div>
                  <div className="bg-black/5 rounded-xl p-4 text-center">
                    <div className="text-2xl font-bold text-black">₹1.2L</div>
                    <div className="text-black/60 text-sm">This Month</div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-black/5 rounded-lg">
                    <span className="text-black/80 text-sm">Birthday Party - Andheri</span>
                    <span className="text-green-600 font-medium text-sm">₹15,000</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-black/5 rounded-lg">
                    <span className="text-black/80 text-sm">Corporate Event - BKC</span>
                    <span className="text-blue-600 font-medium text-sm">₹45,000</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-black/5 rounded-lg">
                    <span className="text-black/80 text-sm">Wedding - Juhu</span>
                    <span className="text-purple-600 font-medium text-sm">₹2,50,000</span>
                  </div>
                </div>
              </div>

              {/* Floating success indicators */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 }}
                viewport={{ once: true }}
                className="absolute -right-4 -top-4 bg-white rounded-xl p-3 shadow-lg border border-black/10"
              >
                <div className="text-center">
                  <div className="text-lg font-bold text-green-600">+300%</div>
                  <div className="text-xs text-black/60">Bookings</div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 1 }}
                viewport={{ once: true }}
                className="absolute -left-4 -bottom-4 bg-white rounded-xl p-3 shadow-lg border border-black/10"
              >
                <div className="text-center">
                  <div className="text-lg font-bold text-blue-600">4.9★</div>
                  <div className="text-xs text-black/60">Rating</div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CTA;