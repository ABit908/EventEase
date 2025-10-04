import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Section, SectionHeading, SectionSubheading } from './ui/section';

const Marketplace = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [showFilters, setShowFilters] = useState(false);

  const filters = ['All', 'Birthday', 'Wedding', 'Corporate', 'Emergency'];
  
  const vendors = [
    {
      id: 1,
      name: "Shubh Events",
      category: "Birthday",
      rating: 4.9,
      reviews: 247,
      price: "₹12,000",
      location: "2.3 km away",
      image: "🎂",
      verified: true,
      premium: true,
      description: "Memorable birthday celebrations with complete decoration and catering packages"
    },
    {
      id: 2, 
      name: "Royal Celebrations",
      category: "Wedding",
      rating: 4.8,
      reviews: 189,
      price: "₹2,50,000",
      location: "1.8 km away",
      image: "💒",
      verified: true,
      premium: false,
      description: "Traditional wedding ceremonies with full-service planning and coordination"
    },
    {
      id: 3,
      name: "Corporate Connect",
      category: "Corporate", 
      rating: 4.7,
      reviews: 156,
      price: "₹45,000",
      location: "3.1 km away",
      image: "🏢",
      verified: true,
      premium: true,
      description: "Professional corporate events, conferences, and business meetings"
    },
    {
      id: 4,
      name: "Peaceful Farewells",
      category: "Funeral",
      rating: 4.9,
      reviews: 92,
      price: "₹25,000",
      location: "1.2 km away", 
      image: "🕊️",
      verified: true,
      premium: false,
      description: "Dignified funeral services with complete ceremony arrangements"
    },
    {
      id: 5,
      name: "Quick Response Events",
      category: "Emergency",
      rating: 4.6,
      reviews: 78,
      price: "₹15,000",
      location: "0.8 km away",
      image: "🚨",
      verified: true,
      premium: true,
      description: "24/7 emergency event services for urgent requirements"
    },
    {
      id: 6,
      name: "Dream Weddings",
      category: "Wedding",
      rating: 4.8,
      reviews: 312,
      price: "₹3,75,000",
      location: "4.2 km away",
      image: "💐", 
      verified: true,
      premium: true,
      description: "Luxury wedding planning with premium venues and services"
    }
  ];

  const filteredVendors = activeFilter === 'All' 
    ? vendors 
    : vendors.filter(vendor => vendor.category === activeFilter);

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
            Marketplace Preview
          </SectionHeading>
          <SectionSubheading className="text-black/70 mx-auto">
            Browse our network of verified vendors. Filter by category, location, 
            price range, and availability to find the perfect match.
          </SectionSubheading>
        </motion.div>
      </div>

      {/* Filter Controls */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="mb-12"
      >
        <div className="flex flex-wrap justify-center gap-3 mb-6">
          {filters.map((filter) => (
            <motion.button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`
                px-6 py-3 rounded-2xl font-medium transition-all duration-300
                ${activeFilter === filter 
                  ? 'bg-black text-white shadow-lg' 
                  : 'bg-black/10 text-black hover:bg-black/20'
                }
              `}
            >
              {filter}
            </motion.button>
          ))}
        </div>

        <div className="flex justify-center">
          <motion.button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 text-black/60 hover:text-black transition-colors"
          >
            <span className="text-sm">Advanced Filters</span>
            <motion.span
              animate={{ rotate: showFilters ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              ▼
            </motion.span>
          </motion.button>
        </div>

        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="mt-6 bg-black/5 rounded-2xl p-6 border border-black/10">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-caption font-medium text-black/70 mb-2">
                      Price Range
                    </label>
                    <div className="flex gap-2">
                      <input 
                        type="number" 
                        placeholder="Min" 
                        className="flex-1 px-3 py-2 bg-white rounded-lg border border-black/20 text-sm"
                      />
                      <input 
                        type="number" 
                        placeholder="Max" 
                        className="flex-1 px-3 py-2 bg-white rounded-lg border border-black/20 text-sm"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-caption font-medium text-black/70 mb-2">
                      Location
                    </label>
                    <select className="w-full px-3 py-2 bg-white rounded-lg border border-black/20 text-sm">
                      <option>Within 5 km</option>
                      <option>Within 10 km</option>
                      <option>Within 25 km</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-caption font-medium text-black/70 mb-2">
                      Rating
                    </label>
                    <select className="w-full px-3 py-2 bg-white rounded-lg border border-black/20 text-sm">
                      <option>4.5+ Stars</option>
                      <option>4.0+ Stars</option>
                      <option>3.5+ Stars</option>
                    </select>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Vendor Grid */}
      <motion.div 
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12"
      >
        <AnimatePresence mode="wait">
          {filteredVendors.map((vendor, index) => (
            <motion.div
              key={vendor.id}
              layout
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -40 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="bg-white rounded-2xl shadow-soft border border-black/5 overflow-hidden group cursor-pointer"
            >
              {/* Header */}
              <div className="relative p-6 pb-4">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-black/10 rounded-xl flex items-center justify-center text-xl">
                      {vendor.image}
                    </div>
                    <div>
                      <h3 className="font-bold text-black group-hover:text-black/80 transition-colors">
                        {vendor.name}
                      </h3>
                      <p className="text-caption text-black/60">{vendor.category}</p>
                    </div>
                  </div>
                  
                  {vendor.premium && (
                    <span className="px-2 py-1 bg-black text-white text-xs rounded-full">
                      Premium
                    </span>
                  )}
                </div>

                {/* Badges */}
                <div className="flex items-center gap-2 mb-3">
                  {vendor.verified && (
                    <span className="flex items-center gap-1 px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                      <span>✓</span> Verified
                    </span>
                  )}
                  <span className="flex items-center gap-1 px-2 py-1 bg-black/10 text-black/70 text-xs rounded-full">
                    ⭐ {vendor.rating} ({vendor.reviews})
                  </span>
                </div>

                <p className="text-caption text-black/70 leading-relaxed mb-4">
                  {vendor.description}
                </p>
              </div>

              {/* Footer */}
              <div className="px-6 pb-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="font-bold text-black text-lg">{vendor.price}</div>
                    <div className="text-caption text-black/60">starting price</div>
                  </div>
                  <div className="text-right">
                    <div className="text-caption text-black/60">{vendor.location}</div>
                    <div className="text-caption text-black/60">Available today</div>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full btn-dark py-3 text-sm"
                >
                  Quick Book
                </motion.button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* CTA Section */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center bg-black/5 rounded-2xl p-8 border border-black/10"
      >
        <h3 className="text-heading font-bold text-black mb-4">
          Ready to explore our full marketplace?
        </h3>
        <p className="text-body text-black/70 mb-6 max-w-2xl mx-auto">
          Join thousands of satisfied customers who've found their perfect event vendors 
          through EventEase. Browse 500+ verified vendors across all categories.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button className="btn-dark">
            Browse All Vendors
          </button>
          <button className="btn-outline-dark">
            Post Your Requirement
          </button>
        </div>

        <div className="mt-6 flex justify-center items-center gap-8 text-caption text-black/60">
          <span className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full" />
            500+ Verified vendors
          </span>
          <span className="flex items-center gap-2">
            <div className="w-2 h-2 bg-blue-500 rounded-full" />
            All major cities
          </span>
          <span className="flex items-center gap-2">
            <div className="w-2 h-2 bg-purple-500 rounded-full" />
            24/7 Support
          </span>
        </div>
      </motion.div>
    </Section>
  );
};

export default Marketplace;