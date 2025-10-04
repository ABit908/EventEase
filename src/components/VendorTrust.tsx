import React from 'react';
import { motion } from 'framer-motion';
import { Section, SectionHeading, SectionSubheading } from './ui/section';

const VendorTrust = () => {
  const verificationSteps = [
    {
      title: "KYC Verification",
      description: "Complete identity and business document verification",
      icon: "📋",
      status: "Required"
    },
    {
      title: "Background Check", 
      description: "Criminal background and business history verification",
      icon: "🔍",
      status: "Verified"
    },
    {
      title: "Insurance Coverage",
      description: "Liability insurance and event coverage validation",
      icon: "🛡️", 
      status: "Protected"
    },
    {
      title: "Portfolio Review",
      description: "Past work validation and customer testimonials",
      icon: "⭐",
      status: "Approved"
    }
  ];

  const trustBadges = [
    { label: "KYC Complete", color: "bg-green-500" },
    { label: "Insured", color: "bg-blue-500" },
    { label: "Verified", color: "bg-purple-500" },
    { label: "Top Rated", color: "bg-yellow-500" }
  ];

  return (
    <Section variant="light">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <SectionHeading className="text-black mb-6">
              Vendor Trust & 
              <span className="relative">
                {" "}Verification
                <motion.div
                  className="absolute -bottom-1 left-0 h-0.5 bg-black/20 rounded-full"
                  initial={{ width: 0 }}
                  whileInView={{ width: "100%" }}
                  transition={{ duration: 1, delay: 0.5 }}
                  viewport={{ once: true }}
                />
              </span>
            </SectionHeading>
            
            <SectionSubheading className="text-black/70 mb-8">
              Every vendor undergoes rigorous verification. From KYC to insurance, 
              we ensure only trusted professionals serve your events.
            </SectionSubheading>

            <div className="space-y-6">
              {verificationSteps.map((step, index) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-soft border border-black/5"
                >
                  <div className="text-2xl">{step.icon}</div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold text-black">{step.title}</h4>
                      <span className="text-xs px-2 py-1 bg-black/10 rounded-full text-black/70">
                        {step.status}
                      </span>
                    </div>
                    <p className="text-caption text-black/60">{step.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              viewport={{ once: true }}
              className="mt-8 p-6 bg-black/5 rounded-2xl border border-black/10"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-black/10 rounded-full flex items-center justify-center">
                  <span className="text-xl">🏆</span>
                </div>
                <div>
                  <div className="font-semibold text-black">Quality Guarantee</div>
                  <div className="text-caption text-black/60">100% verified vendor network</div>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-black">500+</div>
                  <div className="text-caption text-black/60">Verified Vendors</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-black">98%</div>
                  <div className="text-caption text-black/60">Customer Satisfaction</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        <div>
          {/* Vendor verification demo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Main vendor card */}
            <div className="bg-white rounded-2xl p-6 shadow-elegant border border-black/10">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-16 h-16 bg-black/10 rounded-xl flex items-center justify-center">
                  <span className="text-2xl">🎪</span>
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-black text-lg">Shubh Events</h3>
                  <p className="text-black/60 text-sm">Premium Event Management</p>
                  <div className="flex items-center gap-2 mt-2">
                    <div className="flex text-yellow-500">
                      {[...Array(5)].map((_, i) => (
                        <span key={i}>★</span>
                      ))}
                    </div>
                    <span className="text-black/60 text-sm">4.9 (247 reviews)</span>
                  </div>
                </div>
              </div>

              {/* Trust badges */}
              <div className="mb-6">
                <div className="text-caption text-black/60 mb-3">Verification Status</div>
                <div className="flex flex-wrap gap-2">
                  {trustBadges.map((badge, index) => (
                    <motion.span
                      key={badge.label}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: index * 0.1 + 0.5 }}
                      viewport={{ once: true }}
                      className="flex items-center gap-2 px-3 py-1 bg-black/10 rounded-full text-xs text-black/80"
                    >
                      <div className={`w-2 h-2 rounded-full ${badge.color}`} />
                      {badge.label}
                    </motion.span>
                  ))}
                </div>
              </div>

              {/* Services */}
              <div className="mb-6">
                <div className="text-caption text-black/60 mb-3">Specializations</div>
                <div className="flex flex-wrap gap-2">
                  {['Weddings', 'Corporate Events', 'Birthday Parties'].map((service) => (
                    <span
                      key={service}
                      className="px-2 py-1 bg-black/5 rounded text-xs text-black/70"
                    >
                      {service}
                    </span>
                  ))}
                </div>
              </div>

              {/* Quick stats */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-black/10">
                <div className="text-center">
                  <div className="font-bold text-black">150+</div>
                  <div className="text-xs text-black/60">Events</div>
                </div>
                <div className="text-center">
                  <div className="font-bold text-black">5 Years</div>
                  <div className="text-xs text-black/60">Experience</div>
                </div>
                <div className="text-center">
                  <div className="font-bold text-black">₹50K</div>
                  <div className="text-xs text-black/60">Avg. Budget</div>
                </div>
              </div>

              <button className="w-full btn-dark mt-6">
                View Profile & Book
              </button>
            </div>

            {/* Floating verification badges */}
            <motion.div
              initial={{ opacity: 0, x: 20, y: 20 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              viewport={{ once: true }}
              className="absolute -right-4 -top-4 bg-white rounded-xl p-3 shadow-lg border border-black/10"
            >
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <span className="text-green-600 text-sm">✓</span>
                </div>
                <div>
                  <div className="font-medium text-black text-sm">Verified</div>
                  <div className="text-xs text-black/60">All checks passed</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20, y: -20 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.6, delay: 1 }}
              viewport={{ once: true }}
              className="absolute -left-4 -bottom-4 bg-white rounded-xl p-3 shadow-lg border border-black/10"
            >
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-blue-600 text-sm">🛡️</span>
                </div>
                <div>
                  <div className="font-medium text-black text-sm">Insured</div>
                  <div className="text-xs text-black/60">₹10L coverage</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </Section>
  );
};

export default VendorTrust;