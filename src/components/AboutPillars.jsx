import React from 'react';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import { Users, Briefcase, Building2, Compass, Heart } from 'lucide-react';

// "About Us" — Sustainability, engineered for real-world delivery.
const PILLARS = [
  {
    icon: Users,
    title: 'Who We Are',
    text: 'A professionally managed environmental and sustainability consulting firm, bringing together expertise in waste management, e-waste and textile recycling, urban sanitation, ESG, digital systems and climate advisory.',
  },
  {
    icon: Briefcase,
    title: 'What We Do',
    text: 'We help clients assess current conditions, plan improvements, structure and fund projects, and monitor performance. Our work extends to plastic, electronic and textile waste recovery, recycled-plastic products and carbon footprint assessment.',
  },
  {
    icon: Building2,
    title: 'Whom We Serve',
    text: 'Urban Local Bodies, government agencies, NGOs and private sector institutions across India.',
  },
  {
    icon: Compass,
    title: 'How We Work',
    text: 'Our approach is strategic, data-driven and implementation-ready, combining rigorous field diagnostics with systems-level planning.',
  },
  {
    icon: Heart,
    title: 'What We Stand For',
    text: 'Cleaner cities, responsible resource use, community participation, women’s empowerment and green livelihoods.',
  },
];

const AboutPillars = () => {
  return (
    <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 sm:mb-12 md:mb-16"
        >
          <p className="text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-emerald-600 mb-3">
            Sustainability, Engineered for Real-World Delivery
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-3 sm:mb-4">
            About{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-blue-600">
              Us
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: (idx % 3) * 0.1 }}
                whileHover={{ y: -8 }}
                className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all border border-gray-100 p-6 sm:p-8 h-full"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-emerald-600 to-blue-600 flex items-center justify-center mb-5">
                  <Icon className="text-white" size={26} />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3">
                  {pillar.title}
                </h3>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                  {pillar.text}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AboutPillars;
