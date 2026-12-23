import React from 'react';
import { motion } from 'framer-motion';

const STATIC_CONTENT = {
  title: 'Who We Are',
  subtitle: 'Building Sustainable Cities, One System at a Time',
  description: [
    'SustainEco Systems & Services Pvt. Ltd. is a professionally managed environmental and sustainability consulting firm specialising in Integrated Solid Waste Management (ISWM), urban sanitation, e-waste and textile recycling, Environmental and Social Governance (ESG) assessments and digital monitoring solutions.',
    'We collaborate with Urban Local Bodies, government agencies, NGOs and private sector institutions across India to deliver strategic, data-driven and implementation-ready solutions across the full sustainability and urban infrastructure value chain.'
  ],
  highlights: [
    'Strategic — Plans aligned with policy mandates and local priorities.',
    'Data-Driven — Decisions grounded in field diagnostics and rigorous analysis.',
    'Implementation-Ready — Practical solutions that progress from concept to execution.'
  ]
};

const AboutUsSection = () => {
  const content = STATIC_CONTENT;

  return (
    <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          {/* Title */}
          <div className="text-center mb-8 sm:mb-12">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4"
            >
              {content.title}
            </motion.h1>
            
            {content.subtitle && (
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-lg sm:text-xl md:text-2xl text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-blue-600 font-semibold"
              >
                {content.subtitle}
              </motion.p>
            )}
          </div>

          {/* Description */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 md:p-10 border border-gray-100"
          >
            <div className="space-y-4">
              {content.description.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-base sm:text-lg text-gray-700 leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-6">
              <ul className="space-y-3 text-base sm:text-lg text-gray-700 leading-relaxed list-disc list-inside">
                {content.highlights.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutUsSection;