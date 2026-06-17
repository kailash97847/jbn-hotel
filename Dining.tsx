import { motion } from 'framer-motion';
import { UtensilsCrossed, Wine, Coffee, ChefHat } from 'lucide-react';

export default function Dining() {
  const diningExperiences = [
    {
      name: 'Himalayan Terrace',
      description: 'Open-air dining with panoramic mountain views, featuring local and international cuisine',
      cuisine: 'Fusion',
      timing: '7:00 PM - 11:00 PM',
      image: '/images/dining.jpg',
    },
    {
      name: 'The Sanctuary',
      description: 'Intimate fine dining experience with curated tasting menus and rare Himalayan ingredients',
      cuisine: 'Fine Dining',
      timing: '7:30 PM - 10:30 PM',
      image: '/images/gourmet-dish.jpg',
    },
    {
      name: 'Prana Lounge',
      description: 'All-day dining with wellness-focused menus, organic teas, and fresh juices',
      cuisine: 'Wellness',
      timing: '6:00 AM - 10:00 PM',
      image: '/images/yoga.jpg',
    },
  ];

  const features = [
    { icon: ChefHat, label: 'Master Chefs', value: 'Award-winning culinary team' },
    { icon: UtensilsCrossed, label: 'Farm to Table', value: 'Locally sourced ingredients' },
    { icon: Wine, label: 'Rare Collections', value: 'Curated wine & spirit cellar' },
    { icon: Coffee, label: 'Tea Ceremonies', value: 'Traditional Himalayan teas' },
  ];

  return (
    <section id="dining" className="relative py-24 lg:py-32 bg-black">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-amber-400 text-sm tracking-[0.3em] uppercase">Culinary Excellence</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-white mt-4 tracking-wider">
            Dining Experience
          </h2>
          <p className="text-white/50 mt-6 max-w-2xl mx-auto text-lg font-light">
            A journey through flavors, where Himalayan traditions meet world-class gastronomy
          </p>
        </motion.div>

        {/* Features */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {features.map((feature, index) => (
            <motion.div
              key={feature.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center p-6 rounded-2xl bg-white/5 border border-white/5"
            >
              <feature.icon size={28} className="text-amber-400 mx-auto mb-3" />
              <div className="text-white font-light tracking-wider text-sm">{feature.label}</div>
              <div className="text-white/40 text-xs mt-1">{feature.value}</div>
            </motion.div>
          ))}
        </div>

        {/* Dining Venues */}
        <div className="space-y-8">
          {diningExperiences.map((venue, index) => (
            <motion.div
              key={venue.name}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className={`flex flex-col ${index % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'} gap-8 items-center`}
            >
              {/* Image */}
              <div className="relative w-full md:w-1/2 h-72 md:h-96 rounded-2xl overflow-hidden group">
                <img
                  src={venue.image}
                  alt={venue.name}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="flex items-center gap-3">
                    <span className="bg-amber-500/20 backdrop-blur-sm text-amber-400 text-xs px-3 py-1 rounded-full">
                      {venue.cuisine}
                    </span>
                    <span className="text-white/60 text-sm">{venue.timing}</span>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="w-full md:w-1/2 p-4 md:p-8">
                <h3 className="text-3xl text-white font-light tracking-wider mb-4">
                  {venue.name}
                </h3>
                <p className="text-white/50 text-lg font-light leading-relaxed mb-6">
                  {venue.description}
                </p>
                <motion.button
                  whileHover={{ x: 5 }}
                  className="text-amber-400 tracking-wider text-sm flex items-center gap-2 hover:gap-3 transition-all"
                >
                  EXPLORE MENU
                  <span>→</span>
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}