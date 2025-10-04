import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, TrendingUp, Users, Shield, Calendar, BarChart } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import CustomCursor from '@/components/CustomCursor';
import ScrollProgress from '@/components/ScrollProgress';

const ForVendors = () => {
  const benefits = [
    {
      icon: Users,
      title: 'Expand Your Reach',
      description: 'Access thousands of potential customers actively looking for your services'
    },
    {
      icon: Calendar,
      title: 'Manage Bookings',
      description: 'Streamlined calendar management and booking system at your fingertips'
    },
    {
      icon: TrendingUp,
      title: 'Grow Your Business',
      description: 'Verified badge, featured listings, and increased visibility'
    },
    {
      icon: Shield,
      title: 'Secure Payments',
      description: 'Guaranteed on-time payments with transparent commission structure'
    },
    {
      icon: BarChart,
      title: 'Analytics Dashboard',
      description: 'Track performance, bookings, and revenue in real-time'
    }
  ];

  const verificationSteps = [
    {
      step: '01',
      title: 'Registration',
      description: 'Create your vendor account with basic business information'
    },
    {
      step: '02',
      title: 'KYC Verification',
      description: 'Complete KYC process with business documents and identity proof'
    },
    {
      step: '03',
      title: 'Portfolio Review',
      description: 'Showcase your work, certifications, and customer testimonials'
    },
    {
      step: '04',
      title: 'Go Live',
      description: 'Get verified badge and start receiving bookings'
    }
  ];

  const commissionStructure = [
    { tier: 'Standard', commission: '10-15%', features: ['Basic Listing', 'Calendar Management', 'Payment Processing'] },
    { tier: 'Premium', commission: '8-12%', features: ['Featured Listing', 'Priority Support', 'Advanced Analytics', 'Marketing Tools'] },
    { tier: 'Enterprise', commission: 'Custom', features: ['Dedicated Account Manager', 'API Access', 'Custom Integration', 'White Label Options'] }
  ];

  return (
    <div className="min-h-screen bg-background">
      <CustomCursor />
      <ScrollProgress />
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-black">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.h1 
              className="text-5xl md:text-7xl font-light text-white mb-6 leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              Grow Your Event Business
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-xl text-white/70 leading-relaxed mb-8"
            >
              Join thousands of verified vendors reaching customers across India. Manage bookings, grow revenue, and build your brand.
            </motion.p>
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary text-lg px-8 py-4"
            >
              Become a Vendor
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20">
        <div className="section-container">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-light text-black mb-16 text-center"
          >
            Why Partner With Us
          </motion.h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-surface border border-border rounded-xl p-6"
              >
                <div className="w-12 h-12 rounded-lg bg-black/5 flex items-center justify-center mb-4">
                  <benefit.icon className="w-6 h-6 text-black" />
                </div>
                <h3 className="text-xl font-semibold text-black mb-2">{benefit.title}</h3>
                <p className="text-black/70">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Verification Process */}
      <section className="py-20 bg-black">
        <div className="section-container">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-light text-white mb-16 text-center"
          >
            Simple Onboarding Process
          </motion.h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {verificationSteps.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative"
              >
                <div className="bg-surface border border-border rounded-xl p-6">
                  <div className="text-6xl font-light text-white/20 mb-4">{step.step}</div>
                  <h3 className="text-xl font-semibold text-white mb-2">{step.title}</h3>
                  <p className="text-white/70">{step.description}</p>
                </div>
                {index < verificationSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-white/20" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Commission Structure */}
      <section className="py-20">
        <div className="section-container">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-light text-black mb-4 text-center"
          >
            Transparent Pricing
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-black/70 mb-16 text-center max-w-2xl mx-auto"
          >
            Choose the plan that works best for your business
          </motion.p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {commissionStructure.map((plan, index) => (
              <motion.div
                key={plan.tier}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className={`bg-surface border ${index === 1 ? 'border-primary' : 'border-border'} rounded-xl p-8 relative`}
              >
                {index === 1 && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-black px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </div>
                )}
                
                <h3 className="text-2xl font-semibold text-black mb-2">{plan.tier}</h3>
                <div className="text-4xl font-light text-black mb-6">{plan.commission}</div>
                
                <div className="space-y-3">
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-black flex-shrink-0 mt-0.5" />
                      <span className="text-black/70">{feature}</span>
                    </div>
                  ))}
                </div>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-full mt-8 ${index === 1 ? 'btn-primary' : 'btn-secondary'}`}
                >
                  Get Started
                </motion.button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-black">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-light text-white mb-6">
              Ready to Join?
            </h2>
            <p className="text-xl text-white/70 mb-8">
              Start receiving bookings and growing your business today
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary text-lg px-8 py-4"
            >
              Register as Vendor
            </motion.button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ForVendors;
