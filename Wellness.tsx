import { motion } from 'framer-motion';
import { Droplets, Wind, Heart, Leaf } from 'lucide-react';

interface WellnessService {
  id: number;
  name: string;
  description: string;
  duration: string;
  price: number;
  image: string;
}

interface WellnessProps {
  services: WellnessService[];
}

export default function Wellness({ services }: WellnessProps) {
  const icons = [Droplets, Wind, Heart, Leaf];

  return (
    <section id="wellness" className="relative py-24 lg:py-32 bg-gradient-to-b from-black to-zinc-900">
      {/* Background Image */}
      <div className="absolute inset-0 opacity-20">
        <img
          src="/images/wellness-spa.jpg"
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-amber-400 text-sm tracking-[0.3em] uppercase">Spa & Wellness</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-white mt-4 tracking-wider">
            Wellness Sanctuary
          </h2>
          <p className="text-white/50 mt-6 max-w-2xl mx-auto text-lg font-light">
            Ancient healing traditions meet modern wellness in our Himalayan spa sanctuary
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => {
            const Icon = icons[index % icons.length];
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-white/5 to-transparent border border-white/10 hover:border-amber-500/30 transition-all duration-500"
              >
                <div className="flex flex-col md:flex-row">
                  {/* Image */}
                  <div className="relative w-full md:w-48 h-48 md:h-auto flex-shrink-0 overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.name}
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/50 md:bg-gradient-to-t md:from-black/50 md:to-transparent" />
                  </div>

                  {/* Content */}
                  <div className="p-6 flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center">
                        <Icon size={20} className="text-amber-400" />
                      </div>
                      <h3 className="text-xl text-white font-light tracking-wider group-hover:text-amber-400 transition-colors">
                        {service.name}
                      </h3>
                    </div>
                    
                    <p className="text-white/50 text-sm mb-4">
                      {service.description}
                    </p>

                    <div className="flex items-center justify-between">
                      <div className="text-white/40 text-sm">
                        {service.duration}
                      </div>
                      <div className="text-amber-400 font-light">
                        ₹{service.price.toLocaleString()}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Quote */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <blockquote className="text-2xl md:text-3xl text-white/70 font-light italic max-w-3xl mx-auto leading-relaxed">
            "In the embrace of the Himalayas, find the stillness that heals."
          </blockquote>
          <p className="text-amber-400 mt-6 tracking-wider">— JBN Wellness Philosophy</p>
        </motion.div>
      </div>
    </section>
  );
}