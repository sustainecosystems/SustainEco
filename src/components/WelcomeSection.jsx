import React from 'react';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import { Handshake } from 'lucide-react';

// "A Message to Our Partners" — from the company profile.
const WelcomeSection = () => {
  return (
    <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 sm:mb-10"
        >
          <p className="text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-emerald-600 mb-3">
            A Message to Our Partners
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Welcome to{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-blue-600">
              SustainEco
            </span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Partnering for cleaner, smarter and more sustainable cities.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 sm:p-8 md:p-10"
        >
          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-emerald-600 to-blue-600 flex items-center justify-center mb-6 mx-auto">
            <Handshake className="text-white" size={26} />
          </div>

          <div className="space-y-4 text-base sm:text-lg text-gray-700 leading-relaxed">
            <p>
              It is our pleasure to welcome you to SustainEco Systems &amp;
              Services Pvt. Ltd. We believe that enduring environmental progress
              is founded on sound evidence, pragmatic planning and committed
              partnership.
            </p>
            <p>
              Whether your objective is to strengthen municipal waste and
              sanitation services, prepare a project for funding or chart a
              pathway to lower carbon emissions, our team stands ready to work
              alongside you. We look forward to building that journey together.
            </p>
          </div>

          <p className="mt-8 text-center text-lg sm:text-xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-blue-600">
            Let us build sustainable cities together.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default WelcomeSection;
