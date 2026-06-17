import { motion } from 'framer-motion';
import { Mountain, Compass, Sun, Camera, Star } from 'lucide-react';

interface Experience {
  id: number;
  name: string;
  description: string;
  duration: string;
  category: string;
  image: string;
}

interface ExperiencesProps {
  experiences: Experience[];
}

export default function Experiences({ experiences }: ExperiencesProps) {
  const icons = [Mountain, Compass, Sun, Camera, Star];

  return (
    <section id="experiences" className="relative py-24 lg:py-32 bg-gradient-to-b from-zinc-900 to-black overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '40px 40px',
        }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-amber-400 text-sm tracking-[0.3em] uppercase">Curated Journeys</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-white mt-4 tracking-wider">
            Himalayan Experiences
          </h2>
          <p className="text-white/50 mt-6 max-w-2xl mx-auto text-lg font-light">
            Immerse yourself in the sacred beauty of the Himalayas through our curated experiences
          </p>
        </motion.div>

        {/* Experiences Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {experiences.map((exp, index) => {
            const Icon = icons[index % icons.length];
            return (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative rounded-2xl overflow-hidden cursor-pointer"
                whileHover={{ y: -5 }}
              >
                {/* Image */}
                <div className="relative h-80">
                  <img
                    src={exp.image}
                    alt={exp.name}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
                  
                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="bg-black/40 backdrop-blur-sm text-white/80 text-xs px-3 py-1.5 rounded-full flex items-center gap-2">
                      <Icon size={14} className="text-amber-400" />
                      {exp.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-xl text-white font-light tracking-wider mb-2 group-hover:text-amber-400 transition-colors">
                    {exp.name}
                  </h3>
                  <p className="text-white/60 text-sm mb-3 line-clamp-2">
                    {exp.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-white/40 text-sm">{exp.duration}</span>
                    <motion.span
                      className="text-amber-400 text-sm tracking-wider"
                      whileHover={{ x: 5 }}
                    >
                      Explore →
                    </motion.span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}