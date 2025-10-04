import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Heart, Users, AlertCircle, Gift, Home } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import CustomCursor from '@/components/CustomCursor';
import ScrollProgress from '@/components/ScrollProgress';

const Services = () => {
  const services = [
    {
      icon: Heart,
      title: 'Weddings',
      description: 'Complete wedding planning with verified vendors for venues, catering, photography, and more',
      features: ['Venue Booking', 'Catering Services', 'Photography', 'Decorations', 'Entertainment'],
      gradient: 'from-rose-500/20 to-pink-500/20'
    },
    {
      icon: Gift,
      title: 'Birthday Parties',
      description: 'Everything you need for memorable birthday celebrations of all ages',
      features: ['Cake & Catering', 'Decorations', 'Entertainment', 'Photography', 'Venue Options'],
      gradient: 'from-purple-500/20 to-blue-500/20'
    },
    {
      icon: Users,
      title: 'Corporate Events',
      description: 'Professional services for conferences, team building, and corporate gatherings',
      features: ['Conference Halls', 'Catering', 'AV Equipment', 'Team Activities', 'Event Management'],
      gradient: 'from-blue-500/20 to-cyan-500/20'
    },
    {
      icon: AlertCircle,
      title: 'Funeral Services',
      description: 'Compassionate support for difficult times with respectful and dignified services',
      features: ['Funeral Arrangements', 'Religious Services', 'Transportation', 'Catering', '24/7 Support'],
      gradient: 'from-gray-500/20 to-slate-500/20'
    },
    {
      icon: Calendar,
      title: 'Religious Ceremonies',
      description: 'Traditional and modern arrangements for all religious celebrations',
      features: ['Priest Booking', 'Venue Setup', 'Catering', 'Decorations', 'Audio System'],
      gradient: 'from-amber-500/20 to-orange-500/20'
    },
    {
      icon: Home,
      title: 'House Warming',
      description: 'Make your new beginning special with complete housewarming arrangements',
      features: ['Puja Services', 'Decorations', 'Catering', 'Gift Services', 'Photography'],
      gradient: 'from-green-500/20 to-emerald-500/20'
    }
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
              Our Services
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-xl text-white/70 leading-relaxed"
            >
              From celebrations to solemn occasions, we provide comprehensive event services for every moment that matters
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="section-container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="group relative"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                
                <div className="relative bg-surface border border-border rounded-2xl p-8 h-full backdrop-blur-sm">
                  <div className="mb-6">
                    <div className="w-16 h-16 rounded-xl bg-black/5 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                      <service.icon className="w-8 h-8 text-black" />
                    </div>
                    <h3 className="text-2xl font-semibold text-black mb-3">{service.title}</h3>
                    <p className="text-black leading-relaxed">{service.description}</p>
                  </div>
                  
                  <div className="space-y-2">
                    <p className="text-sm text-black uppercase tracking-wider mb-3">Includes</p>
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                        <span className="text-black text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="mt-8 w-full btn-primary"
                  >
                    Explore Package
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Packages CTA */}
      <section className="py-20 bg-black">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-light text-white mb-6">
              Need Something Custom?
            </h2>
            <p className="text-xl text-white/70 mb-8">
              Build your perfect event package by selecting individual services that match your exact needs
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary text-lg px-8 py-4"
            >
              Create Custom Package
            </motion.button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;
