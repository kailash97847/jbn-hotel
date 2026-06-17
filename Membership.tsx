import { motion } from 'framer-motion';
import { Crown, Gift, Percent, Star, Sparkles } from 'lucide-react';

export default function Membership() {
  const benefits = [
    { icon: Crown, title: 'Priority Reservations', description: 'First access to peak seasons and exclusive suites' },
    { icon: Gift, title: 'Complimentary Upgrades', description: 'Room upgrades when available' },
    { icon: Percent, title: 'Member Rates', description: 'Exclusive pricing on all stays and experiences' },
    { icon: Star, title: 'Concierge Service', description: 'Dedicated personal concierge 24/7' },
    { icon: Sparkles, title: 'Welcome Amenities', description: 'Curated arrival gifts and experiences' },
  ];

  return (
    <section className="relative py-24 lg:py-32 bg-gradient-to-b from-zinc-900 to-black">
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-amber-400 text-sm tracking-[0.3em] uppercase">Exclusive Access</span>
            <h2 className="text-4xl md:text-5xl font-light text-white mt-4 tracking-wider">
              JBN Membership
            </h2>
            <p className="text-white/50 mt-6 text-lg font-light leading-relaxed">
              Join our circle of discerning travelers and unlock a world of exclusive privileges. Membership at JBN is an invitation to experience the extraordinary.
            </p>

            {/* Benefits List */}
            <div className="mt-10 space-y-4">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:border-amber-500/20 transition-all"
                >
                  <benefit.icon size={24} className="text-amber-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="text-white font-light tracking-wider">{benefit.title}</div>
                    <div className="text-white/40 text-sm mt-1">{benefit.description}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Membership Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative aspect-[3/4] max-w-sm mx-auto">
              {/* Card Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-zinc-800 via-zinc-900 to-black rounded-3xl border border-amber-500/20 overflow-hidden">
                {/* Pattern */}
                <div className="absolute inset-0 opacity-5">
                  <div className="absolute inset-0" style={{
                    backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
                    backgroundSize: '20px 20px',
                  }} />
                </div>

                {/* Card Content */}
                <div className="relative p-8 h-full flex flex-col justify-between">
                  {/* Header */}
                  <div>
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center">
                        <span className="text-black font-bold text-sm">JBN</span>
                      </div>
                      <div>
                        <div className="text-amber-400 text-xs tracking-[0.2em]">MEMBERSHIP</div>
                        <div className="text-white font-light tracking-wider">Privilege Circle</div>
                      </div>
                    </div>

                    <div className="text-white/30 text-sm tracking-widest">MEMBER SINCE 2024</div>
                  </div>

                  {/* Member Name */}
                  <div className="my-8">
                    <div className="text-white/40 text-xs mb-2">VALUED MEMBER</div>
                    <div className="text-white text-2xl font-light tracking-wider">Your Name</div>
                  </div>

                  {/* Footer */}
                  <div className="flex items-end justify-between">
                    <div>
                      <div className="text-white/30 text-xs">MEMBER ID</div>
                      <div className="text-amber-400 font-light tracking-wider">JBN-XXXX-XXXX</div>
                    </div>
                    <div className="w-16 h-16 rounded-full border-2 border-amber-500/30 flex items-center justify-center">
                      <Crown size={28} className="text-amber-400" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Glow Effect */}
              <div className="absolute -inset-4 bg-amber-500/10 rounded-3xl blur-2xl -z-10" />
            </div>

            {/* CTA */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full mt-8 bg-gradient-to-r from-amber-500 to-amber-600 text-black py-4 rounded-xl font-medium tracking-wider"
            >
              REQUEST MEMBERSHIP
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}