import React from 'react';
import { Linkedin, Twitter, ArrowRight, Zap, Globe, Users } from 'lucide-react';
import { motion } from 'framer-motion';

export const About: React.FC = () => {
  return (
    <div className="pt-24 min-h-screen bg-dark-900 overflow-hidden">
      {/* Background Gradients */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-500/10 blur-[100px] rounded-full mix-blend-screen" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-emerald-600/10 blur-[100px] rounded-full mix-blend-screen" />
      </div>

      {/* Header */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-900/10 blur-3xl -z-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold text-white mb-6"
          >
            We're building the <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-emerald-200">Operating System</span> for Social Commerce
          </motion.h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Verse empowers businesses to turn social interactions into revenue. We believe the future of commerce is conversational, personal, and instant.
          </p>
        </div>
      </section>

      {/* Founder / Vision Section */}
      <section className="py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 md:p-12 overflow-hidden relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-brand-500/5 to-transparent opacity-0 group-hover:opacity-100 transition duration-500" />

            <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-20">
              {/* Image Column */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="w-full lg:w-1/2"
              >
                <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10 group-hover:border-brand-500/30 transition-all duration-300">
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 via-transparent to-transparent z-10" />
                  <img
                    src="/peter-gatitu.jpg"
                    alt="Peter Gatitu Mwangi"
                    className="w-full h-[320px] sm:h-[400px] md:h-[500px] object-cover hover:scale-105 transition duration-700"
                  />
                  <div className="absolute bottom-6 left-6 z-20">
                    <div className="text-white font-bold text-2xl mb-1">Peter Gatitu Mwangi</div>
                    <div className="text-brand-400 font-medium flex items-center gap-2">
                      Founder & CEO <Zap size={16} fill="currentColor" />
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Content Column */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="w-full lg:w-1/2 relative z-10"
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 text-brand-400 text-sm font-medium mb-6 border border-brand-500/20">
                  <Users size={14} /> The Visionary
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                  Bridging the gap between <br />
                  <span className="text-gray-400">social engagement & commerce</span>
                </h2>
                <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
                  <p>
                    Peter is a visionary entrepreneur dedicated to solving the disconnect between social engagement and e-commerce transactions in emerging markets.
                  </p>
                  <p>
                    With deep expertise in product development and market expansion, Peter founded Verse to give businesses the tools they need to automate sales where their customers already are: <span className="text-white font-medium">WhatsApp, Instagram, and SMS.</span>
                  </p>
                </div>

                <div className="flex flex-wrap gap-4 mt-8">
                  <a
                    href="https://x.com/gatitu_mwangi"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-dark-800 hover:bg-dark-700 text-white rounded-xl transition-all border border-white/10 hover:border-brand-500/30 group/btn"
                  >
                    <Twitter size={18} className="group-hover/btn:text-brand-400 transition-colors" />
                    <span>Follow on X</span>
                  </a>
                  <a
                    href="https://ke.linkedin.com/in/petergat2"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-brand-600 hover:bg-brand-700 text-white rounded-xl transition-all shadow-[0_0_20px_rgba(22,163,74,0.2)] hover:shadow-[0_0_30px_rgba(22,163,74,0.4)]"
                  >
                    <Linkedin size={18} />
                    <span>Connect on LinkedIn</span>
                    <ArrowRight size={16} />
                  </a>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats/Values Grid */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { value: '2,000+', label: 'Merchants', desc: 'Empowering businesses across the continent.', icon: <Users className="text-brand-400 mb-4 h-8 w-8" /> },
            { value: '$50M+', label: 'Revenue Processed', desc: 'Helping our merchants grow their GMV year over year.', icon: <Zap className="text-brand-400 mb-4 h-8 w-8" /> },
            { value: '50+', label: 'Languages', desc: 'Breaking language barriers with AI-driven conversations.', icon: <Globe className="text-brand-400 mb-4 h-8 w-8" /> }
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 rounded-2xl bg-white/[0.03] border border-white/10 hover:bg-white/[0.06] hover:border-white/20 transition-all duration-300 group"
            >
              {stat.icon}
              <div className="text-5xl font-bold text-white mb-2 tracking-tight group-hover:text-brand-400 transition-colors">{stat.value}</div>
              <div className="text-white font-medium mb-4 text-lg">{stat.label}</div>
              <p className="text-gray-400 text-sm leading-relaxed">{stat.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};