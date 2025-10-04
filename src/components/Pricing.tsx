import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Section, SectionHeading, SectionSubheading } from './ui/section';

const Pricing = () => {
  const [activeTab, setActiveTab] = useState('customers');

  const customerPricing = [
    {
      title: "Free for Customers",
      description: "Browse, compare, and book events without any platform fees",
      features: [
        "Browse all vendors",
        "Compare prices & packages", 
        "Read reviews & ratings",
        "Basic customer support",
        "Standard booking protection"
      ],
      price: "₹0",
      period: "Forever",
      cta: "Start Browsing",
      popular: false
    }
  ];

  const vendorPricing = [
    {
      title: "Commission Model",
      description: "Pay only when you get bookings. No upfront costs.",
      features: [
        "5-8% commission on bookings",
        "Basic vendor profile",
        "Customer lead notifications",
        "Payment processing included",
        "Standard support"
      ],
      price: "5-8%",
      period: "Per booking",
      cta: "Join as Vendor",
      popular: true
    },
    {
      title: "Premium Subscription",
      description: "Enhanced visibility and features for serious vendors",
      features: [
        "Reduced 3-5% commission",
        "Premium profile placement",
        "Advanced analytics dashboard",
        "Priority customer support",
        "Marketing boost campaigns",
        "Custom package builder"
      ],
      price: "₹2,999",
      period: "Per month",
      cta: "Go Premium",
      popular: false
    }
  ];

  const emergencyPricing = [
    {
      title: "Emergency Services",
      description: "Additional fee for urgent bookings within 24 hours",
      features: [
        "Priority vendor matching",
        "24/7 emergency support",
        "Guaranteed 2-hour response",
        "Expedited coordination",
        "Crisis management support"
      ],
      price: "₹500-2000",
      period: "Per emergency",
      cta: "Emergency Booking",
      popular: false
    }
  ];

  const getCurrentPricing = () => {
    switch (activeTab) {
      case 'customers': return customerPricing;
      case 'vendors': return vendorPricing;
      case 'emergency': return emergencyPricing;
      default: return customerPricing;
    }
  };

  const tabs = [
    { id: 'customers', label: 'For Customers', icon: '👥' },
    { id: 'vendors', label: 'For Vendors', icon: '🏪' },
    { id: 'emergency', label: 'Emergency', icon: '🚨' }
  ];

  return (
    <Section variant="dark">
      <div className="text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <SectionHeading className="text-white mb-6">
            Transparent Pricing
          </SectionHeading>
          <SectionSubheading className="text-white/80 mx-auto">
            Simple, fair pricing for everyone. Customers browse for free, 
            vendors pay only on successful bookings.
          </SectionSubheading>
        </motion.div>
      </div>

      {/* Tab Navigation */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="flex justify-center mb-12"
      >
        <div className="bg-white/10 rounded-2xl p-2 backdrop-blur-sm border border-white/20">
          <div className="flex gap-2">
            {tabs.map((tab) => (
              <motion.button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`
                  flex items-center gap-3 px-6 py-3 rounded-xl font-medium transition-all duration-300
                  ${activeTab === tab.id 
                    ? 'bg-white text-black shadow-lg' 
                    : 'text-white/70 hover:text-white hover:bg-white/10'
                  }
                `}
              >
                <span className="text-lg">{tab.icon}</span>
                <span>{tab.label}</span>
              </motion.button>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Pricing Cards */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -40 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
        >
          {getCurrentPricing().map((plan, index) => (
            <motion.div
              key={plan.title}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`
                relative rounded-2xl border backdrop-blur-sm
                ${plan.popular 
                  ? 'bg-white/10 border-white/30 shadow-glow' 
                  : 'bg-white/5 border-white/20'
                }
              `}
            >
              {plan.popular && (
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="absolute -top-3 left-1/2 transform -translate-x-1/2"
                >
                  <span className="bg-white text-black px-4 py-1 rounded-full text-xs font-medium">
                    Most Popular
                  </span>
                </motion.div>
              )}

              <div className="p-8">
                <div className="text-center mb-8">
                  <h3 className="text-heading font-bold text-white mb-3">
                    {plan.title}
                  </h3>
                  <p className="text-body text-white/70 mb-6 leading-relaxed">
                    {plan.description}
                  </p>
                  
                  <div className="mb-6">
                    <span className="text-4xl font-bold text-white">{plan.price}</span>
                    <span className="text-white/60 ml-2">/ {plan.period}</span>
                  </div>
                </div>

                <div className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <motion.div
                      key={feature}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 + featureIndex * 0.05 + 0.3 }}
                      className="flex items-center gap-3"
                    >
                      <div className="w-5 h-5 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-white text-xs">✓</span>
                      </div>
                      <span className="text-white/80 text-sm">{feature}</span>
                    </motion.div>
                  ))}
                </div>

                <motion.button
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className={`
                    w-full py-4 rounded-xl font-semibold transition-all duration-300
                    ${plan.popular 
                      ? 'btn-primary' 
                      : 'btn-secondary'
                    }
                  `}
                >
                  {plan.cta}
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>

      {/* Business Model Explanation */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="bg-white/5 rounded-2xl p-8 border border-white/10"
      >
        
      </motion.div>
    </Section>
  );
};

export default Pricing;