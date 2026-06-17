import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

interface Room {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  size: string;
  features: string[];
}

interface SignatureStaysProps {
  rooms: Room[];
  onBookNow: () => void;
}

export default function SignatureStays({ rooms, onBookNow }: SignatureStaysProps) {
  return (
    <section id="stays" className="relative py-24 lg:py-32 bg-black">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-16"
        >
          <span className="text-amber-400 text-sm tracking-[0.3em] uppercase">Accommodations</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-white mt-4 tracking-wider">
            Signature Stays
          </h2>
          <p className="text-white/50 mt-6 max-w-2xl mx-auto text-lg font-light">
            Each room is a sanctuary of peace, designed to harmonize with the majestic Himalayan landscape
          </p>
        </motion.div>

        {/* Room Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {rooms.slice(0, 6).map((room, index) => (
            <motion.div
              key={room.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: index * 0.1 }}
              className="group relative"
            >
              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-b from-zinc-900 to-black border border-white/5 hover:border-amber-500/30 transition-all duration-500">
                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={room.image}
                    alt={room.name}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                  
                  {/* Price Tag */}
                  <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm px-4 py-2 rounded-full">
                    <span className="text-amber-400 font-light">₹{room.price.toLocaleString()}</span>
                    <span className="text-white/50 text-sm">/night</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl text-white font-light tracking-wider mb-2 group-hover:text-amber-400 transition-colors">
                    {room.name}
                  </h3>
                  <p className="text-white/50 text-sm mb-4 line-clamp-2">
                    {room.description}
                  </p>
                  
                  {/* Features */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {room.features?.slice(0, 3).map((feature, i) => (
                      <span key={i} className="text-xs text-white/40 bg-white/5 px-3 py-1 rounded-full">
                        {feature}
                      </span>
                    ))}
                  </div>

                  {/* CTA */}
                  <motion.button
                    onClick={onBookNow}
                    className="w-full flex items-center justify-center gap-2 bg-white/5 hover:bg-amber-500/10 border border-white/10 hover:border-amber-500/30 text-white py-3 rounded-xl transition-all group/btn"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span>Reserve</span>
                    <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}