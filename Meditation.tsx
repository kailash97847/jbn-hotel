import { motion } from 'framer-motion';
import { Wind, Sunrise, Moon, Flower2 } from 'lucide-react';

export default function Meditation() {
  const retreats = [
    {
      name: 'Sunrise Meditation',
      description: 'Begin your day with guided meditation as the first rays touch the Himalayan peaks',
      timing: '5:30 AM - 7:00 AM',
      icon: Sunrise,
    },
    {
      name: 'Pranayama Sessions',
      description: 'Ancient breathing techniques to harmonize body, mind, and spirit',
      timing: '7:00 AM - 8:00 AM',
      icon: Wind,
    },
    {
      name: 'Full Moon Ceremonies',
      description: 'Sacred rituals under the luminous Himalayan sky, connecting with cosmic energies',
      timing: 'Monthly',
      icon: Moon,
    },
    {
      name: 'Sound Healing',
      description: 'Vibrational therapy using Tibetan singing bowls and ancient instruments',
      timing: '4:00 PM - 5:30 PM',
      icon: Flower2,
    },
  ];

  return (
    <section className="relative py-24 lg:py-32 bg-black">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/images/meditation.jpg"
          alt=""
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/70 to-black" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-amber-400 text-sm tracking-[0.3em] uppercase">Inner Journey</span>
            <h2 className="text-4xl md:text-5xl font-light text-white mt-4 tracking-wider">
              Meditation & Private Retreats
            </h2>
            <p className="text-white/50 mt-6 text-lg font-light leading-relaxed">
              In the silence of the mountains, discover the depths of your own being. Our meditation programs are designed for seekers of inner peace, offering ancient practices in a setting of profound natural beauty.
            </p>
            
            <motion.button
              whileHover={{ scale: 1.02 }}
              className="mt-8 bg-gradient-to-r from-amber-500 to-amber-600 text-black px-8 py-4 rounded-full text-sm font-medium tracking-wider"
            >
              BOOK PRIVATE RETREAT
            </motion.button>
          </motion.div>

          {/* Retreats Grid */}
          <div className="grid sm:grid-cols-2 gap-4">
            {retreats.map((retreat, index) => (
              <motion.div
                key={retreat.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-amber-500/30 transition-all group"
              >
                <retreat.icon size={24} className="text-amber-400 mb-4" />
                <h3 className="text-white font-light tracking-wider mb-2 group-hover:text-amber-400 transition-colors">
                  {retreat.name}
                </h3>
                <p className="text-white/50 text-sm mb-3">
                  {retreat.description}
                </p>
                <span className="text-amber-400/70 text-xs">{retreat.timing}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}