import React from 'react';
import { motion } from 'framer-motion';
import { Target, Users, Lightbulb, Award } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import CustomCursor from '@/components/CustomCursor';
import ScrollProgress from '@/components/ScrollProgress';

const About = () => {
  const values = [
    {
      icon: Target,
      title: 'Our Mission',
      description: 'To simplify event planning and make quality services accessible to everyone, creating memorable experiences effortlessly.'
    },
    {
      icon: Lightbulb,
      title: 'Our Vision',
      description: 'To become India\'s most trusted platform for event services, connecting millions of users with verified vendors.'
    },
    {
      icon: Users,
      title: 'Our Team',
      description: 'A passionate team of innovators, designers, and problem-solvers dedicated to transforming the event industry.'
    },
    {
      icon: Award,
      title: 'Our Values',
      description: 'Trust, transparency, and excellence drive everything we do. Quality and customer satisfaction are our top priorities.'
    }
  ];

  const stats = [
    { number: '50K+', label: 'Active Users' },
    { number: '2000+', label: 'Verified Vendors' },
    { number: '100K+', label: 'Events Organized' },
    { number: '4.8/5', label: 'Average Rating' }
  ];

  const timeline = [
    {
      year: '2024 Q1',
      title: 'Idea Validation',
      description: 'Market research and user interviews to validate the concept'
    },
    {
      year: '2024 Q2',
      title: 'MVP Development',
      description: 'Building the core platform and onboarding initial vendors'
    },
    {
      year: '2024 Q3',
      title: 'Pilot Launch',
      description: 'Launch in 2 cities with selected service categories'
    },
    {
      year: '2024 Q4',
      title: 'Expansion',
      description: 'Scale to 10+ cities and add more service categories'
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
              className="text-5xl md:text-7xl font-light text-foreground mb-6 leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              About EventEase
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-xl text-muted-foreground leading-relaxed"
            >
              We're on a mission to make event planning effortless, bringing together the best vendors and services on a single platform.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20">
        <div className="section-container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-light text-foreground mb-2">{stat.number}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-black">
        <div className="section-container">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-light text-foreground mb-16 text-center"
          >
            What Drives Us
          </motion.h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02, y: -5 }}
                className="bg-surface border border-border rounded-xl p-8"
              >
                <div className="w-16 h-16 rounded-xl bg-white/5 flex items-center justify-center mb-6">
                  <value.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-semibold text-foreground mb-3">{value.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Problem Statement */}
      <section className="py-20">
        <div className="section-container">
          <div className="max-w-4xl mx-auto">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-light text-foreground mb-8"
            >
              The Problem We're Solving
            </motion.h2>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="space-y-6 text-muted-foreground text-lg leading-relaxed"
            >
              <p>
                Planning events in India is fragmented and time-consuming. People spend hours coordinating with multiple vendors, 
                facing trust issues and last-minute emergencies.
              </p>
              <p>
                There's no unified platform for both celebratory and emergency event services. Existing solutions are either 
                limited to specific categories (like weddings) or lack the technology to provide seamless experiences.
              </p>
              <p>
                EventEase bridges this gap by providing a one-stop platform where users can discover verified vendors, 
                compare transparent pricing, and book services instantly — all within a few clicks.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-black">
        <div className="section-container">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-light text-foreground mb-16 text-center"
          >
            Our Journey
          </motion.h2>
          
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              <div className="absolute left-8 top-0 bottom-0 w-px bg-white/10" />
              
              {timeline.map((item, index) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="relative pl-20 pb-12 last:pb-0"
                >
                  <div className="absolute left-0 w-16 h-16 rounded-full bg-surface border-2 border-primary flex items-center justify-center">
                    <span className="text-xs font-semibold text-primary">{item.year}</span>
                  </div>
                  
                  <div className="bg-surface border border-border rounded-xl p-6">
                    <h3 className="text-xl font-semibold text-foreground mb-2">{item.title}</h3>
                    <p className="text-muted-foreground">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-light text-foreground mb-6">
              Join Our Journey
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Be part of India's fastest-growing event services platform
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary text-lg px-8 py-4"
              >
                Get Started
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-secondary text-lg px-8 py-4"
              >
                Contact Us
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
