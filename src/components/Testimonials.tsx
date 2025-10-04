import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Section, SectionHeading, SectionSubheading } from './ui/section';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const testimonials = [
    {
      id: 1,
      name: "Priya Sharma",
      role: "Working Professional",
      event: "Birthday Party",
      rating: 5,
      quote: "EventEase made my daughter's birthday party planning effortless. Found the perfect vendor in minutes, transparent pricing, and everything was handled professionally. The vendor was verified and delivered exactly what was promised.",
      location: "Mumbai",
      savings: "₹8,000"
    },
    {
      id: 2,
      name: "Rajesh & Meera Patel",
      role: "Soon-to-be-married Couple",
      event: "Wedding",
      rating: 5,
      quote: "Planning our wedding through EventEase was a game-changer. We compared 15+ vendors instantly, read genuine reviews, and booked our dream wedding package. The platform's verification process gave us complete confidence.",
      location: "Delhi",
      savings: "₹1,20,000"
    },
    {
      id: 3,
      name: "Tech Solutions Pvt Ltd",
      role: "HR Manager",
      event: "Corporate Event",
      rating: 5,
      quote: "For our annual conference, EventEase connected us with a vendor who understood our corporate needs perfectly. The booking process was smooth, and the emergency support feature saved us when we needed last-minute changes.",
      location: "Bangalore",
      savings: "₹45,000"
    },
    {
      id: 4,
      name: "Anita Krishnan",
      role: "Family Member",
      event: "Funeral Service",
      rating: 5,
      quote: "During a difficult time, EventEase helped us find a compassionate vendor who handled everything with dignity and care. The 24/7 support was invaluable, and we didn't have to worry about arrangements during our grief.",
      location: "Chennai",
      savings: "Priceless peace of mind"
    },
    {
      id: 5,
      name: "Rohit Verma",
      role: "Event Vendor",
      event: "Vendor Experience",
      rating: 5,
      quote: "As a catering vendor, EventEase transformed my business. The platform brings quality leads, handles payments securely, and the commission model is fair. My bookings increased 300% in just 6 months.",
      location: "Pune",
      savings: "300% increase in bookings"
    }
  ];

  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, testimonials.length]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  return (
    <Section variant="light">
      <div className="text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <SectionHeading className="text-black mb-6">
            Customer Success Stories
          </SectionHeading>
          <SectionSubheading className="text-black/70 mx-auto">
            Real experiences from customers and vendors who've transformed their 
            event planning with EventEase.
          </SectionSubheading>
        </motion.div>
      </div>

      <div className="relative max-w-6xl mx-auto">
        {/* Main Testimonial Display */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-2xl"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="bg-white rounded-2xl p-8 md:p-12 shadow-elegant border border-black/5"
            >
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
                {/* Quote Section */}
                <div className="lg:col-span-2">
                  <div className="mb-6">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="flex text-yellow-500 text-xl">
                        {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                          <span key={i}>★</span>
                        ))}
                      </div>
                      <span className="px-3 py-1 bg-black/10 rounded-full text-xs font-medium text-black/70">
                        {testimonials[currentIndex].event}
                      </span>
                    </div>
                    
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.2 }}
                      className="relative"
                    >
                      <span className="text-6xl text-black/10 absolute -left-4 -top-4">"</span>
                      <p className="text-body-lg text-black/80 leading-relaxed relative z-10 italic">
                        {testimonials[currentIndex].quote}
                      </p>
                    </motion.div>
                  </div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="flex items-center justify-between"
                  >
                    <div>
                      <div className="font-bold text-black text-lg">
                        {testimonials[currentIndex].name}
                      </div>
                      <div className="text-black/60">
                        {testimonials[currentIndex].role} • {testimonials[currentIndex].location}
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className="text-sm text-black/60">Saved</div>
                      <div className="font-bold text-green-600">
                        {testimonials[currentIndex].savings}
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Avatar/Visual Section */}
                <div className="lg:col-span-1 flex justify-center">
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="relative"
                  >
                    <div className="w-32 h-32 bg-gradient-to-br from-black/20 to-black/5 rounded-full flex items-center justify-center text-4xl">
                      {testimonials[currentIndex].event === 'Birthday Party' && '🎂'}
                      {testimonials[currentIndex].event === 'Wedding' && '💒'}
                      {testimonials[currentIndex].event === 'Corporate Event' && '🏢'}
                      {testimonials[currentIndex].event === 'Funeral Service' && '🕊️'}
                      {testimonials[currentIndex].event === 'Vendor Experience' && '🏪'}
                    </div>
                    
                    {/* Floating success indicator */}
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.6, type: "spring", stiffness: 200 }}
                      className="absolute -bottom-2 -right-2 w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white"
                    >
                      ✓
                    </motion.div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* Navigation Controls */}
        <div className="flex items-center justify-center mt-8 gap-4">
          <motion.button
            onClick={prevSlide}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="w-12 h-12 bg-black/10 rounded-full flex items-center justify-center hover:bg-black/20 transition-colors"
          >
            <span className="text-black">←</span>
          </motion.button>

          <div className="flex gap-2">
            {testimonials.map((_, index) => (
              <motion.button
                key={index}
                onClick={() => goToSlide(index)}
                whileHover={{ scale: 1.2 }}
                className={`
                  w-3 h-3 rounded-full transition-all duration-300
                  ${currentIndex === index ? 'bg-black' : 'bg-black/30'}
                `}
              />
            ))}
          </div>

          <motion.button
            onClick={nextSlide}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="w-12 h-12 bg-black/10 rounded-full flex items-center justify-center hover:bg-black/20 transition-colors"
          >
            <span className="text-black">→</span>
          </motion.button>
        </div>

        {/* Auto-play indicator */}
        <div className="text-center mt-4">
          <div className="text-caption text-black/60">
            {isAutoPlaying ? 'Auto-playing' : 'Paused'} • Click any dot to navigate
          </div>
        </div>
      </div>

      {/* Trust Indicators */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        viewport={{ once: true }}
        className="mt-16 grid grid-cols-1 md:grid-cols-4 gap-8"
      >
        {[
          { metric: "5,000+", label: "Happy Customers" },
          { metric: "500+", label: "Verified Vendors" },
          { metric: "4.8/5", label: "Average Rating" },
          { metric: "98%", label: "Success Rate" }
        ].map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 + 0.5 }}
            viewport={{ once: true }}
            className="text-center bg-black/5 rounded-xl p-6 border border-black/10"
          >
            <div className="text-3xl font-bold text-black mb-2">{stat.metric}</div>
            <div className="text-black/60">{stat.label}</div>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
};

export default Testimonials;