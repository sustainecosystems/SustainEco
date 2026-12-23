import React from 'react';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';

// "The SustainEco Advantage" — the eight key differentiators.
const ADVANTAGES = [
  {
    number: '01',
    title: 'Integrated, End-to-End Expertise',
    text: 'Capabilities spanning diagnostics, planning, project reports, procurement, digital systems and monitoring across the sustainability and urban infrastructure value chain.',
  },
  {
    number: '02',
    title: 'Evidence-Led Decision Making',
    text: 'Baseline assessments, waste characterisation and field research ensure that our recommendations rest on data.',
  },
  {
    number: '03',
    title: 'Implementation-Ready Solutions',
    text: 'Practical roadmaps, bankable project reports and tender documentation that help move projects from concept to funded execution.',
  },
  {
    number: '04',
    title: 'Digital Intelligence',
    text: 'Real-time dashboards and integrated MIS that turn field data into clear, executive-ready insight.',
  },
  {
    number: '05',
    title: 'Circular Economy in Action',
    text: 'Recycling solutions for plastic, electronic and textile waste, connected with useful products such as eco-benches, school desks and upcycled goods.',
  },
  {
    number: '06',
    title: 'Climate & ESG Capability',
    text: 'From Scope 1, 2 and 3 inventories to ESG and BRSR advisory, we support credible disclosure and decarbonisation planning.',
  },
  {
    number: '07',
    title: 'Community-Centred Impact',
    text: 'Public consultation, community participation, women’s empowerment and green livelihoods are integral to our approach.',
  },
  {
    number: '08',
    title: 'Flexible, Client-Focused Engagement',
    text: 'Short-term assignments or long-term retainers, tailored to government agencies, Urban Local Bodies, NGOs and private institutions.',
  },
];

const AdvantageSection = () => {
  return (
    <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 sm:mb-12 md:mb-16"
        >
          <p className="text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-emerald-600 mb-3">
            Our Key Differentiators
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-3 sm:mb-4">
            The SustainEco{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-blue-600">
              Advantage
            </span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            SustainEco is distinguished by its ability to connect strategy, field
            evidence, technology and implementation in the service of sustainable
            urban development.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {ADVANTAGES.map((item, idx) => (
            <motion.div
              key={item.number}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.45, delay: (idx % 4) * 0.08 }}
              whileHover={{ y: -8 }}
              className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all border border-gray-100 p-6 h-full"
            >
              <span className="block text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-blue-600 mb-3">
                {item.number}
              </span>
              <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {item.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AdvantageSection;
