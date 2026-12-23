import React from 'react';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';

// "Our Services at a Glance" — the ten offerings, in profile order.
const GLANCE = [
  { number: '01', title: 'Advanced Solid Waste Management Solutions' },
  { number: '02', title: 'Smart Digital & IT Systems' },
  { number: '03', title: 'Post-Consumer Plastic Waste & Circular Economy' },
  { number: '04', title: 'Plastic Waste Aggregation & Recycling Solutions' },
  { number: '05', title: 'E-Waste Recycling Services' },
  { number: '06', title: 'Textile Recycling Services' },
  { number: '07', title: 'Carbon Footprint Assessment & Climate Advisory' },
  { number: '08', title: 'Urban Sanitation Excellence & Strategic Planning' },
  { number: '09', title: 'Environmental & Social Governance (ESG) Assessments' },
  { number: '10', title: 'Transaction Advisory & Capital Project Support' },
];

const ServicesGlance = () => {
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
            What We Offer
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-3 sm:mb-4">
            Our Services at a{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-blue-600">
              Glance
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 sm:gap-6">
          {GLANCE.map((item, idx) => (
            <motion.div
              key={item.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.45, delay: (idx % 5) * 0.08 }}
              whileHover={{ y: -6 }}
              className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all border border-gray-100 p-5 sm:p-6 h-full"
            >
              <span className="block text-3xl sm:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-blue-600 mb-3">
                {item.number}
              </span>
              <h3 className="text-sm sm:text-base font-semibold text-gray-900 leading-snug">
                {item.title}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesGlance;
