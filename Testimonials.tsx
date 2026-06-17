import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';

interface Testimonial {
  id: number;
  name: string;
  location: string;
  rating: number;
  review: string;
  image: string;
  room_type: string;
}

interface TestimonialsProps {
  testimonials: Testimonial[];
}

export default function Testimonials({ testimonials }: TestimonialsProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  const navigate = (direction: 'prev' | 'next') => {
    if (direction === 'prev') {
      setCurrentIndex(currentIndex === 0 ? testimonials.length - 1 : currentIndex - 1);
    } else {
      setCurrentIndex((currentIndex + 1) % testimonials.length);
    }
  };

  if (!testimonials.length) return null;

  return (
    <section className="relative py-24 lg:py-32 bg-black overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-500/20 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-5xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-amber-400 text-sm tracking-[0.3em] uppercase">Guest Stories</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-white mt-4 tracking-wider">
            Experiences Shared
          </h2>
        </motion.div>

        {/* Testimonial Carousel */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              {/* Quote Icon */}
              <Quote size={48} className="text-amber-400/30 mx-auto mb-8" />

              {/* Review */}
              <p className="text-xl md:text-2xl text-white/80 font-light italic leading-relaxed max-w-3xl mx-auto mb-8">
                "{testimonials[currentIndex].review}"
              </p>

              {/* Rating */}
              <div className="flex items-center justify-center gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className={i < testimonials[currentIndex].rating ? 'text-amber-400 fill-amber-400' : 'text-white/20'}
                  />
                ))}
              </div>

              {/* Guest Info */}
              <div className="flex items-center justify-center gap-4">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-black font-medium text-lg">
                  {testimonials[currentIndex].name.charAt(0)}
                </div>
                <div className="text-left">
                  <div className="text-white font-light tracking-wider">{testimonials[currentIndex].name}</div>
                  <div className="text-white/40 text-sm">{testimonials[currentIndex].location}</div>
                </div>
              </div>

              {/* Room Type */}
              <div className="mt-4 text-amber-400/60 text-sm">
                Stayed in {testimonials[currentIndex].room_type}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-12">
            <button
              onClick={() => navigate('prev')}
              className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:border-amber-500 hover:text-amber-400 transition-all"
            >
              <ChevronLeft size={20} />
            </button>
            
            {/* Dots */}
            <div className="flex items-center gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentIndex ? 'bg-amber-400 w-6' : 'bg-white/20'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={() => navigate('next')}
              className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:border-amber-500 hover:text-amber-400 transition-all"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}