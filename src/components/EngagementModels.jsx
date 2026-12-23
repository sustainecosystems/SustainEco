import React from 'react';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';

// "Engagement Models" — the four ways clients work with SustainEco.
const MODELS = [
  {
    key: 'A',
    title: 'Assess & Plan',
    blurb: 'Establishing the evidence base and strategic direction.',
    rows: [
      {
        type: 'Baseline Assessments & Gap Analysis',
        deliver:
          'Rigorous diagnostic studies that establish clear benchmarks for improvement.',
        services: '01, 02',
      },
      {
        type: 'City-Level SWM & Sanitation Planning',
        deliver:
          'Strategic, municipal-scale planning support for waste management and sanitation.',
        services: '01, 02',
      },
      {
        type: 'Quantitative Survey Implementation',
        deliver:
          'Structured field data collection to support evidence-based decisions.',
        services: '01, 03',
      },
      {
        type: 'Data Collection & Field Research',
        deliver: 'On-ground research support that captures local realities.',
        services: '01, 03',
      },
    ],
  },
  {
    key: 'B',
    title: 'Design & Enable',
    blurb: 'Building the systems and documentation that move projects forward.',
    rows: [
      {
        type: 'Real-Time Dashboards & MIS Development',
        deliver:
          'Digital tools that give decision-makers clear operational oversight.',
        services: '02',
      },
      {
        type: 'DPR & Tender Advisory Support',
        deliver: 'Bankable project reports and expert procurement guidance.',
        services: '10',
      },
    ],
  },
  {
    key: 'C',
    title: 'Monitor & Assure',
    blurb: 'Safeguarding compliance, quality and performance.',
    rows: [
      {
        type: 'Third-Party Monitoring & Audits',
        deliver: 'Independent verification of compliance and performance.',
        services: '03–06',
      },
      {
        type: 'Monitoring & Quality Assurance',
        deliver: 'Continuous oversight of project delivery.',
        services: '03–06',
      },
    ],
  },
  {
    key: 'D',
    title: 'Flexible Partnership',
    blurb: 'An engagement structure shaped around client needs.',
    rows: [
      {
        type: 'Short-Term Projects & Long-Term Retainers',
        deliver:
          'Flexible durations, from focused assignments to sustained advisory support.',
        services: '01–10',
      },
    ],
  },
];

const EngagementModels = () => {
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
            How to Work With Us
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-3 sm:mb-4">
            Engagement{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-blue-600">
              Models
            </span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            SustainEco offers flexible engagement models aligned with each
            client&rsquo;s priorities, project stage and delivery requirements.
            Clients may engage us for a focused assignment or as a long-term
            partner across our key services.
          </p>
        </motion.div>

        <div className="space-y-8 sm:space-y-10">
          {MODELS.map((model, idx) => (
            <motion.div
              key={model.key}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden"
            >
              {/* Model header */}
              <div className="flex items-start gap-4 p-6 sm:p-8 border-b border-gray-100">
                <span className="w-12 h-12 shrink-0 rounded-xl bg-gradient-to-br from-emerald-600 to-blue-600 text-white font-bold text-xl flex items-center justify-center">
                  {model.key}
                </span>
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-900">
                    {model.title}
                  </h3>
                  <p className="text-sm sm:text-base text-gray-600 mt-1">
                    {model.blurb}
                  </p>
                </div>
              </div>

              {/* Rows — a table on desktop, stacked cards on mobile */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-gray-50">
                    <tr className="text-xs uppercase tracking-wider text-gray-500">
                      <th className="px-6 py-3 font-semibold">
                        Engagement Type
                      </th>
                      <th className="px-6 py-3 font-semibold">
                        What We Deliver
                      </th>
                      <th className="px-6 py-3 font-semibold whitespace-nowrap">
                        Services
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {model.rows.map((row, i) => (
                      <tr
                        key={i}
                        className="border-t border-gray-100 hover:bg-emerald-50/40 transition-colors"
                      >
                        <td className="px-6 py-4 text-sm font-semibold text-gray-900 align-top">
                          {row.type}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600 align-top">
                          {row.deliver}
                        </td>
                        <td className="px-6 py-4 text-sm font-medium text-blue-700 whitespace-nowrap align-top">
                          {row.services}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="md:hidden divide-y divide-gray-100">
                {model.rows.map((row, i) => (
                  <div key={i} className="p-6">
                    <h4 className="text-sm font-semibold text-gray-900 mb-1">
                      {row.type}
                    </h4>
                    <p className="text-sm text-gray-600 mb-2">{row.deliver}</p>
                    <span className="text-xs font-medium text-blue-700">
                      Services {row.services}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EngagementModels;
