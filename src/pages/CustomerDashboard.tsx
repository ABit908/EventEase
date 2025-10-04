import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Calendar, MapPin, Heart, Clock, TrendingUp, User, Search, Filter, ChevronRight } from "lucide-react";

const CustomerDashboard = () => {
  const [user, setUser] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);

  useEffect(() => {
    // Mock user data - replace with actual Supabase session
    setUser({
      name: "Guest User",
      email: "guest@example.com",
      avatar: "https://ui-avatars.com/api/?name=Guest+User&background=fff&color=000"
    });
  }, []);

  const eventCategories = [
    {
      id: "weddings",
      title: "Weddings",
      icon: "💍",
      description: "Plan your perfect wedding day",
      gradient: "from-pink-500 to-rose-600",
      stats: { venues: 450, packages: "From ₹5L" }
    },
    {
      id: "birthdays",
      title: "Birthdays",
      icon: "🎂",
      description: "Celebrate life's special moments",
      gradient: "from-purple-500 to-indigo-600",
      stats: { venues: 280, packages: "From ₹25K" }
    },
    {
      id: "corporate",
      title: "Corporate Events",
      icon: "🏢",
      description: "Professional events & conferences",
      gradient: "from-blue-500 to-cyan-600",
      stats: { venues: 320, packages: "From ₹1L" }
    },
    {
      id: "funerals",
      title: "Memorial Services",
      icon: "🕊️",
      description: "Dignified farewell ceremonies",
      gradient: "from-gray-600 to-slate-700",
      stats: { venues: 150, packages: "From ₹15K" }
    }
  ];

  const recentActivity = [
    { venue: "Grand Ballroom Palace", date: "2025-03-15", status: "Interested", type: "wedding" },
    { venue: "Skyline Rooftop", date: "2025-04-22", status: "Visit Scheduled", type: "birthday" },
    { venue: "Conference Center Pro", date: "2025-05-10", status: "Quote Received", type: "corporate" }
  ];

  const savedVenues = [
    { name: "Royal Garden Hall", location: "Mumbai, Maharashtra", price: "₹8.5L", rating: 4.8, image: "https://images.unsplash.com/photo-1519167758481-83f29da8700e?w=400" },
    { name: "Sunset Beach Resort", location: "Goa", price: "₹12L", rating: 4.9, image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=400" },
    { name: "Urban Loft Venue", location: "Bangalore", price: "₹3.5L", rating: 4.7, image: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=400" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black">
      {/* Header */}
      <motion.header
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-black/50 backdrop-blur-xl border-b border-white/10 sticky top-0 z-40"
      >
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center font-bold text-black">
                E
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">EventEase</h1>
                <p className="text-xs text-white/60">Your Event Operating System</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                <Search className="w-5 h-5 text-white/70" />
              </button>
              <div className="flex items-center gap-3 bg-white/5 px-4 py-2 rounded-lg">
                <img src={user?.avatar} alt={user?.name} className="w-8 h-8 rounded-full" />
                <div className="hidden md:block">
                  <p className="text-sm font-semibold text-white">{user?.name}</p>
                  <p className="text-xs text-white/60">{user?.email}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
            Welcome back, {user?.name?.split(' ')[0] || 'Guest'}
          </h2>
          <p className="text-white/60">Discover and plan your perfect event</p>
        </motion.div>

        {/* Quick Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8"
        >
          {[
            { icon: Heart, label: "Saved Venues", value: savedVenues.length, color: "text-pink-400" },
            { icon: Calendar, label: "Upcoming Visits", value: "2", color: "text-blue-400" },
            { icon: Clock, label: "Active Quotes", value: "5", color: "text-purple-400" },
            { icon: TrendingUp, label: "Budget Used", value: "₹12L", color: "text-green-400" }
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 + index * 0.05 }}
              className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all"
            >
              <stat.icon className={`w-8 h-8 ${stat.color} mb-3`} />
              <p className="text-2xl font-bold text-white mb-1">{stat.value}</p>
              <p className="text-sm text-white/60">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Event Categories */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold text-white">Choose Your Event Type</h3>
            <button className="flex items-center gap-2 text-white/60 hover:text-white transition-colors">
              <Filter className="w-4 h-4" />
              <span className="text-sm">Filters</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {eventCategories.map((category, index) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSelectedCategory(category.id)}
                className={`relative overflow-hidden rounded-2xl cursor-pointer group`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-90`}></div>
                <div className="relative p-6 h-full flex flex-col justify-between">
                  <div>
                    <div className="text-4xl mb-3">{category.icon}</div>
                    <h4 className="text-xl font-bold text-white mb-2">{category.title}</h4>
                    <p className="text-sm text-white/80 mb-4">{category.description}</p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs text-white/90">
                      <span>{category.stats.venues} Venues</span>
                      <span>{category.stats.packages}</span>
                    </div>
                    <button className="w-full bg-white/20 backdrop-blur-sm text-white py-2 rounded-lg hover:bg-white/30 transition-all flex items-center justify-center gap-2 group-hover:gap-3">
                      Explore
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Saved Venues */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold text-white">Your Saved Venues</h3>
            <button className="text-sm text-white/60 hover:text-white transition-colors">
              View All
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {savedVenues.map((venue, index) => (
              <motion.div
                key={venue.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl overflow-hidden hover:bg-white/10 transition-all"
              >
                <div className="relative h-48 overflow-hidden">
                  <img src={venue.image} alt={venue.name} className="w-full h-full object-cover" />
                  <div className="absolute top-4 right-4">
                    <Heart className="w-6 h-6 text-pink-500 fill-pink-500" />
                  </div>
                </div>
                <div className="p-5">
                  <h4 className="text-lg font-bold text-white mb-2">{venue.name}</h4>
                  <div className="flex items-center gap-2 text-sm text-white/60 mb-3">
                    <MapPin className="w-4 h-4" />
                    {venue.location}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-white">{venue.price}</span>
                    <div className="flex items-center gap-1">
                      <span className="text-yellow-400">★</span>
                      <span className="text-sm text-white/80">{venue.rating}</span>
                    </div>
                  </div>
                  <button className="w-full mt-4 bg-white text-black py-2 rounded-lg hover:bg-white/90 transition-all font-semibold">
                    View Details
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <h3 className="text-2xl font-bold text-white mb-6">Recent Activity</h3>
          <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl overflow-hidden">
            {recentActivity.map((activity, index) => (
              <div
                key={index}
                className="p-5 border-b border-white/10 last:border-b-0 hover:bg-white/5 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                      <Calendar className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white mb-1">{activity.venue}</h4>
                      <p className="text-sm text-white/60">{activity.date} • {activity.type}</p>
                    </div>
                  </div>
                  <span className="px-4 py-2 bg-blue-500/20 text-blue-400 rounded-lg text-sm font-medium">
                    {activity.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default CustomerDashboard;