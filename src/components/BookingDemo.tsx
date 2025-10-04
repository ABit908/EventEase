import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Section, SectionHeading, SectionSubheading } from './ui/section';

const BookingDemo = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const bookingSteps = [
    {
      title: "Select Date & Time",
      description: "Real-time availability checking",
      visual: "calendar"
    },
    {
      title: "Vendor Accepts",
      description: "Instant confirmation from verified vendor",
      visual: "confirmation"
    },
    {
      title: "Payment Secured",
      description: "Protected payment with escrow guarantee",
      visual: "payment"
    },
    {
      title: "Event Confirmed",
      description: "Full details shared with all parties",
      visual: "success"
    }
  ];

  const startDemo = () => {
    setIsPlaying(true);
    setCurrentStep(0);
    
    const interval = setInterval(() => {
      setCurrentStep(prev => {
        if (prev >= bookingSteps.length - 1) {
          clearInterval(interval);
          setIsPlaying(false);
          return 0;
        }
        return prev + 1;
      });
    }, 2000);
  };

  const CalendarVisual = () => (
    <div className="bg-white rounded-xl p-4 shadow-lg">
      <div className="text-black font-semibold mb-3">December 2024</div>
      <div className="grid grid-cols-7 gap-1 text-center text-xs mb-2">
        {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(day => (
          <div key={day} className="text-black/60 p-1">{day}</div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {Array.from({ length: 35 }, (_, i) => {
          const day = i - 6;
          const isSelected = day === 15;
          const isAvailable = day > 0 && day <= 31 && day !== 25;
          
          return (
            <motion.div
              key={i}
              className={`
                h-8 flex items-center justify-center text-xs rounded
                ${isSelected ? 'bg-black text-white' : 
                  isAvailable && day > 0 ? 'text-black hover:bg-black/10 cursor-pointer' : 
                  'text-black/30'}
              `}
              whileHover={isAvailable && day > 0 ? { scale: 1.1 } : {}}
            >
              {day > 0 && day <= 31 ? day : ''}
            </motion.div>
          );
        })}
      </div>
      <div className="mt-3 text-center">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="inline-flex items-center gap-2 bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs"
        >
          <div className="w-2 h-2 bg-green-500 rounded-full" />
          Available: Dec 15, 2024
        </motion.div>
      </div>
    </div>
  );

  const ConfirmationVisual = () => (
    <div className="space-y-3">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-xl p-4 shadow-lg"
      >
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
            <span className="text-green-600">✓</span>
          </div>
          <div>
            <div className="font-semibold text-black">Shubh Events</div>
            <div className="text-xs text-black/60">Confirmed availability</div>
          </div>
        </div>
        <div className="text-xs text-black/70">
          "We're available for your birthday party on Dec 15th. Let's make it special!"
        </div>
      </motion.div>
      
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="bg-blue-50 rounded-xl p-3 border border-blue-200"
      >
        <div className="text-xs text-blue-800 font-medium">Response time: 2 minutes</div>
      </motion.div>
    </div>
  );

  const PaymentVisual = () => (
    <div className="bg-white rounded-xl p-4 shadow-lg">
      <div className="flex items-center justify-between mb-4">
        <div className="font-semibold text-black">Secure Payment</div>
        <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
          <span className="text-green-600 text-xs">🔒</span>
        </div>
      </div>
      
      <div className="space-y-3">
        <div className="flex justify-between text-sm">
          <span className="text-black/70">Package Amount</span>
          <span className="text-black font-medium">₹25,000</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-black/70">Platform Fee</span>
          <span className="text-black font-medium">₹500</span>
        </div>
        <div className="border-t border-black/10 pt-2">
          <div className="flex justify-between font-semibold">
            <span className="text-black">Total</span>
            <span className="text-black">₹25,500</span>
          </div>
        </div>
      </div>

      <motion.div
        initial={{ scale: 0.95 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.3 }}
        className="mt-4 bg-black text-white rounded-lg p-3 text-center"
      >
        <div className="text-sm font-medium">Payment Secured</div>
        <div className="text-xs opacity-80">Held in escrow until event completion</div>
      </motion.div>
    </div>
  );

  const SuccessVisual = () => (
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="bg-white rounded-xl p-6 shadow-lg text-center"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
        className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4"
      >
        <span className="text-green-600 text-2xl">🎉</span>
      </motion.div>
      
      <div className="font-bold text-black text-lg mb-2">Event Confirmed!</div>
      <div className="text-black/70 text-sm mb-4">
        December 15, 2024 • Birthday Party<br />
        Vendor: Shubh Events
      </div>
      
      <div className="space-y-2">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-black/5 rounded-lg p-2 text-xs text-black/70"
        >
          📱 Booking details sent to your phone
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="bg-black/5 rounded-lg p-2 text-xs text-black/70"
        >
          📧 Confirmation email with vendor contact
        </motion.div>
      </div>
    </motion.div>
  );

  const renderVisual = (step: string) => {
    switch (step) {
      case 'calendar': return <CalendarVisual />;
      case 'confirmation': return <ConfirmationVisual />;
      case 'payment': return <PaymentVisual />;
      case 'success': return <SuccessVisual />;
      default: return <CalendarVisual />;
    }
  };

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
            Real-time Booking Demo
          </SectionHeading>
          <SectionSubheading className="text-white/80 mx-auto">
            See how EventEase makes booking seamless. From selection to confirmation 
            in minutes, not hours.
          </SectionSubheading>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Demo Controls */}
        <div>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="space-y-6 mb-8">
              {bookingSteps.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className={`
                    flex items-start gap-4 p-4 rounded-xl transition-all duration-500
                    ${currentStep === index && isPlaying ? 
                      'bg-white/10 border border-white/20' : 
                      'bg-white/5 border border-white/10'
                    }
                  `}
                >
                  <motion.div
                    className={`
                      w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold
                      ${currentStep >= index && isPlaying ? 
                        'bg-white text-black' : 
                        'bg-white/20 text-white/60'
                      }
                    `}
                    animate={{
                      scale: currentStep === index && isPlaying ? 1.1 : 1,
                      backgroundColor: currentStep >= index && isPlaying ? '#ffffff' : 'rgba(255,255,255,0.2)'
                    }}
                  >
                    {index + 1}
                  </motion.div>
                  
                  <div>
                    <h4 className="font-semibold text-white mb-1">{step.title}</h4>
                    <p className="text-caption text-white/70">{step.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.button
              onClick={startDemo}
              disabled={isPlaying}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`
                btn-primary w-full
                ${isPlaying ? 'opacity-50 cursor-not-allowed' : ''}
              `}
            >
              {isPlaying ? 'Demo Running...' : 'Start Booking Demo'}
            </motion.button>

            <div className="mt-6 text-center">
              <div className="text-caption text-white/60">
                ⚡ Average booking time: <span className="text-white font-medium">3.5 minutes</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Visual Demo */}
        <div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="relative min-h-[400px] flex items-center justify-center"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-sm"
              >
                {renderVisual(bookingSteps[currentStep]?.visual || 'calendar')}
              </motion.div>
            </AnimatePresence>

            {/* Progress indicator */}
            <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2">
              <div className="flex gap-2">
                {bookingSteps.map((_, index) => (
                  <motion.div
                    key={index}
                    className={`
                      w-2 h-2 rounded-full transition-colors duration-300
                      ${currentStep >= index && isPlaying ? 'bg-white' : 'bg-white/30'}
                    `}
                    animate={{
                      scale: currentStep === index && isPlaying ? 1.5 : 1
                    }}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        viewport={{ once: true }}
        className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8"
      >
        {[
          { stat: "3.5 min", label: "Average booking time" },
          { stat: "98%", label: "First-time success rate" },
          { stat: "<2 min", label: "Vendor response time" }
        ].map((item, index) => (
          <div key={index} className="text-center">
            <div className="text-4xl font-bold text-white mb-2">{item.stat}</div>
            <div className="text-white/60">{item.label}</div>
          </div>
        ))}
      </motion.div>
    </Section>
  );
};

export default BookingDemo;