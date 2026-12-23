import React, { useRef, useState } from 'react';
// eslint-disable-next-line no-unused-vars
import { motion, useInView } from 'framer-motion';
import { CheckCircle } from 'lucide-react';
import ImageLightbox from './ImageLightbox';

const LOCAL_SERVICE_IMAGES = {
  solidWaste: new URL(
    '../assets/images/Waste Management & Circular Economy.jpeg',
    import.meta.url,
  ).href,
  digitalSystems: new URL(
    '../assets/images/GIS Mapping & Real-Time Data Dashboards.jpeg',
    import.meta.url,
  ).href,
  circularEconomy: new URL(
    '../assets/images/Natural Resource Management.jpeg',
    import.meta.url,
  ).href,
  plasticAggregation: new URL(
    '../assets/images/Preparation of DPRs for Solid Waste Management – Various ULBs in Karnataka, Uttar Pradesh, and Kerala (2014–2018).jpeg',
    import.meta.url,
  ).href,
  eWaste: new URL(
    '../assets/images/E-Waste Recycling Services.jpeg',
    import.meta.url,
  ).href,
  textileRecycling: new URL(
    '../assets/images/Social Development & Socio-Economic Studies.jpeg',
    import.meta.url,
  ).href,
  climateAdvisory: new URL(
    '../assets/images/Climate Change Mitigation & Adaptation.jpeg',
    import.meta.url,
  ).href,
  urbanSanitation: new URL(
    '../assets/images/Environmental Sustainability.jpeg',
    import.meta.url,
  ).href,
  esgAssessments: new URL(
    '../assets/images/Baseline Assessment and IT Dashboard Development – Ayodhya City (Uttar Pradesh).jpeg',
    import.meta.url,
  ).href,
  transactionAdvisory: new URL(
    '../assets/images/Plastic Waste Leakage Study – Ganga River Cities (UNEP, 2020).jpeg',
    import.meta.url,
  ).href,
};

// The ten key services, as set out in the company profile.
const services = [
  {
    number: '01',
    title: 'Advanced Solid Waste Management Solutions',
    summary:
      'Rigorous field diagnostics, integrated with systems-level planning, to unlock operational and financial value across the entire waste management lifecycle.',
    image: LOCAL_SERVICE_IMAGES.solidWaste,
    points: [
      {
        name: 'Waste Quantification & Characterisation',
        text: 'Data-driven baseline assessments and waste-stream analysis that inform high-yield resource recovery strategies.',
      },
      {
        name: 'Logistics & Route Optimisation',
        text: 'High-efficiency collection and transportation models designed to reduce operating overheads and carbon footprint.',
      },
      {
        name: 'Strategic Processing & Disposal Planning',
        text: 'Future-ready master plans for waste processing, diversion and sustainable alternatives to landfill.',
      },
      {
        name: 'MRF Excellence & Upgrades',
        text: 'Optimisation of Material Recovery Facilities to enhance throughput, material purity and economic value.',
      },
    ],
  },
  {
    number: '02',
    title: 'Smart Digital & IT Systems',
    summary:
      'Engineering the digital backbone that transforms field data into executive-ready decision intelligence.',
    image: LOCAL_SERVICE_IMAGES.digitalSystems,
    points: [
      {
        name: 'Real-Time Analytics Dashboards',
        text: 'Customised performance dashboards and KPI frameworks for effective operational oversight.',
      },
      {
        name: 'Waste Operations Tracking System',
        text: 'End-to-end design, development and implementation of systems for tracking waste operations.',
      },
      {
        name: 'MIS Architecture & System Integration',
        text: 'Unified Management Information Systems that consolidate fragmented environmental data.',
      },
      {
        name: 'Policy-Aligned Performance Monitoring',
        text: 'Digital oversight systems calibrated to national and local regulatory mandates.',
      },
    ],
  },
  {
    number: '03',
    title: 'Post-Consumer Plastic Waste & Circular Economy',
    summary:
      'End-to-end solutions that transform post-consumer plastic waste into valuable, durable and sustainable infrastructure products, while promoting community participation, women’s empowerment and green livelihoods.',
    image: LOCAL_SERVICE_IMAGES.circularEconomy,
    points: [
      {
        name: 'Eco-Benches',
        text: 'Durable public seating manufactured from recycled plastic for parks, public spaces and community areas.',
      },
      {
        name: 'Recycled Plastic School Desks',
        text: 'Sustainable, weather-resistant school furniture developed from recovered plastic materials.',
      },
      {
        name: 'Sanitation Stations',
        text: 'Recycled-plastic sanitation infrastructure to improve hygiene and public health.',
      },
      {
        name: 'Portable Toilets',
        text: 'Sustainable, portable sanitation solutions for public spaces, events and underserved communities.',
      },
      {
        name: 'Plastic Banks',
        text: 'Community-based plastic collection, segregation and aggregation systems that strengthen waste recovery and recycling.',
      },
      {
        name: 'Recycled Plastic Structural Boards',
        text: 'Conversion of low-value and difficult-to-recycle plastics into durable boards for construction, furniture and infrastructure applications.',
      },
    ],
  },
  {
    number: '04',
    title: 'Plastic Waste Aggregation & Recycling Solutions',
    summary:
      'A dependable, traceable link between waste aggregators and authorised recyclers.',
    image: LOCAL_SERVICE_IMAGES.plasticAggregation,
    points: [
      {
        name: 'Aggregator–Recycler Linkages',
        text: 'Connecting waste aggregators with authorised recyclers.',
      },
      {
        name: 'Assured Payments',
        text: 'Ensuring payment to aggregators at the time of material dispatch.',
      },
      {
        name: 'Risk & Deduction Management',
        text: 'Absorption of recycler-side deductions, subject to contamination of less than 3%.',
      },
      {
        name: 'Recycling Certificate Facilitation',
        text: 'Managing the procurement of recycling certificates.',
      },
      {
        name: 'Waste Procurement & Logistics',
        text: 'Coordination of plastic waste sourcing, quality assessment and transportation.',
      },
      {
        name: 'EPR & Recycling Compliance',
        text: 'Support for traceable recycling and regulatory compliance.',
      },
    ],
  },
  {
    number: '05',
    title: 'E-Waste Recycling Services',
    summary:
      'Responsible, secure and traceable management of end-of-life electronics, recovering valuable resources while protecting people and the environment.',
    image: LOCAL_SERVICE_IMAGES.eWaste,
    points: [
      {
        name: 'Collection & Reverse Logistics',
        text: 'Scheduled pick-ups, collection drives and drop-off points for businesses, institutions and communities.',
      },
      {
        name: 'Secure IT Asset Disposition',
        text: 'Inventory, documented handover and data sanitisation or physical destruction of data-bearing devices.',
      },
      {
        name: 'Segregation & Safe Dismantling',
        text: 'Systematic sorting and channelisation of equipment and components to authorised dismantlers and recyclers.',
      },
      {
        name: 'Resource Recovery',
        text: 'Recovery of metals, plastics and other materials through authorised recycling partners.',
      },
      {
        name: 'Hazardous Component Handling',
        text: 'Safe routing of batteries and other hazardous fractions to authorised treatment facilities.',
      },
      {
        name: 'EPR & Compliance Support',
        text: 'Documentation, traceability and reporting support aligned with applicable E-Waste Management Rules.',
      },
    ],
  },
  {
    number: '06',
    title: 'Textile Recycling Services',
    summary:
      'Giving discarded textiles a second life through circular solutions that reduce landfill burden and create green livelihoods.',
    image: LOCAL_SERVICE_IMAGES.textileRecycling,
    points: [
      {
        name: 'Textile Collection Programmes',
        text: 'Collection bins, drives and take-back programmes for households, institutions, retailers and manufacturers.',
      },
      {
        name: 'Sorting & Grading',
        text: 'Segregation by fibre type, condition and end use to maximise recovery value.',
      },
      {
        name: 'Reuse & Upcycling',
        text: 'Conversion of suitable textiles into bags, furnishings and other useful products.',
      },
      {
        name: 'Fibre Recovery & Recycling',
        text: 'Channelling non-reusable material to recycling partners for yarn, wipes, insulation and stuffing.',
      },
      {
        name: 'Pre-Consumer Waste Solutions',
        text: 'Aggregation and recycling of cutting scraps, offcuts and surplus stock from textile and garment units.',
      },
      {
        name: 'Community & Livelihood Initiatives',
        text: 'Engaging women’s groups and local communities in sorting, upcycling and awareness.',
      },
    ],
  },
  {
    number: '07',
    title: 'Carbon Footprint Assessment & Climate Advisory',
    summary:
      'Measuring emissions, strengthening disclosures and charting credible pathways to decarbonisation.',
    image: LOCAL_SERVICE_IMAGES.climateAdvisory,
    points: [
      {
        name: 'Carbon Footprint Assessment',
        text: 'Quantification of organisational and facility-level carbon emissions.',
      },
      {
        name: 'GHG Emissions Inventory',
        text: 'Assessment and reporting of Scope 1, 2 and 3 emissions.',
      },
      {
        name: 'Industrial GHG Assessment',
        text: 'Emission monitoring and assessment for Effluent Treatment Plants (ETPs) and industrial facilities.',
      },
      {
        name: 'Carbon Accounting & MRV',
        text: 'Development of GHG accounting systems and Excel-based Monitoring, Reporting and Verification (MRV) tools.',
      },
      {
        name: 'ESG & BRSR Advisory',
        text: 'Support for sustainability disclosures and carbon reporting.',
      },
      {
        name: 'Climate & Decarbonisation Strategy',
        text: 'Identification of emission hotspots and development of carbon reduction roadmaps.',
      },
      {
        name: 'ISO 14064 Compliance Support',
        text: 'GHG inventory documentation and readiness for third-party verification.',
      },
      {
        name: 'Capacity Building & Training',
        text: 'Training in GHG accounting, carbon management and sustainability.',
      },
    ],
  },
  {
    number: '08',
    title: 'Urban Sanitation Excellence & Strategic Planning',
    summary:
      'Enabling municipal and urban bodies to translate policy mandates into actionable, benchmarked sanitation strategies.',
    image: LOCAL_SERVICE_IMAGES.urbanSanitation,
    points: [
      {
        name: 'City-Wide Sanitation Blueprints',
        text: 'Comprehensive City Sanitation Plans (CSPs) aligned with local development priorities.',
      },
      {
        name: 'Service Level Benchmarking (SLB)',
        text: 'Performance evaluation against institutional benchmarks to establish clear baselines for improvement.',
      },
      {
        name: 'Systemic Gap Analysis',
        text: 'Diagnostic mapping of infrastructure, regulatory and capability deficits.',
      },
      {
        name: 'Strategic Improvement Roadmaps',
        text: 'Phased capital and operational plans that drive compliance and service delivery outcomes.',
      },
    ],
  },
  {
    number: '09',
    title: 'Environmental & Social Governance (ESG) Assessments',
    summary:
      'Robust assurance and stakeholder frameworks that help organisations de-risk projects and meet statutory obligations.',
    image: LOCAL_SERVICE_IMAGES.esgAssessments,
    points: [
      {
        name: 'Regulatory Compliance & Audits',
        text: 'Environmental audits that mitigate statutory risk and ensure alignment with applicable standards.',
      },
      {
        name: 'Impact Assessments & Statutory Filings',
        text: 'Environmental and Social Impact Assessments (ESIA) in support of project approvals.',
      },
      {
        name: 'Stakeholder Risk Mitigation',
        text: 'Public consultation frameworks and social baseline studies that build community alignment and strengthen project viability.',
      },
    ],
  },
  {
    number: '10',
    title: 'Transaction Advisory & Capital Project Support',
    summary:
      'Financial and procurement frameworks that advance projects from concept to funded execution.',
    image: LOCAL_SERVICE_IMAGES.transactionAdvisory,
    points: [
      {
        name: 'DPR Preparation & Feasibility',
        text: 'Bankable Detailed Project Reports that support institutional funding and approvals.',
      },
      {
        name: 'Bid Management & Procurement Support',
        text: 'Transparent tender structuring, RFP documentation and bid evaluation.',
      },
      {
        name: 'Institutional & Financial Structuring',
        text: 'Viability gap assessments and financial modelling for public utility programmes.',
      },
      {
        name: 'Public-Private Partnership (PPP) Structuring',
        text: 'Risk-sharing frameworks and concession design to attract private operators and investors.',
      },
    ],
  },
];

const CoreServicesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.05 });
  const [servicesDetails] = useState(services);
  const [preview, setPreview] = useState(null);

  return (
    <section
      id="services"
      ref={ref}
      className="py-12 sm:py-16 md:py-20 bg-white mt-10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 sm:mb-12 md:mb-16"
        >
          <p className="text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-emerald-600 mb-3">
            Capabilities
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-3 sm:mb-4">
            Our Key <span className="text-blue-700">Services</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Strategic, data-driven and implementation-ready solutions across the
            full sustainability and urban infrastructure value chain
          </p>
        </motion.div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {servicesDetails.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: (idx % 3) * 0.1 }}
              className="bg-white rounded-xl sm:rounded-2xl shadow-md hover:shadow-lg transition-all group overflow-hidden border border-gray-100 flex flex-col"
            >
              {/* Image */}
              <div
                className="relative cursor-pointer"
                onClick={() =>
                  setPreview({
                    src: service.image,
                    alt: service.title,
                    caption: service.title,
                  })
                }
              >
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-44 sm:h-52 md:h-56 object-cover rounded-t-xl sm:rounded-t-2xl"
                />
                <span className="absolute top-4 left-4 bg-white/95 text-blue-700 font-bold text-sm px-3 py-1.5 rounded-lg shadow">
                  {service.number}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 text-center mb-3">
                  {service.title}
                </h3>

                <p className="text-sm text-gray-600 leading-relaxed text-center mb-5">
                  {service.summary}
                </p>

                {/* Points */}
                <ul className="space-y-3">
                  {service.points.map((point, pointIdx) => (
                    <li key={pointIdx} className="flex items-start gap-3">
                      <CheckCircle
                        className="text-green-500 flex-shrink-0 mt-1"
                        size={20}
                      />
                      <span className="text-sm text-gray-700 leading-relaxed">
                        <span className="font-semibold text-gray-900">
                          {point.name}
                        </span>{' '}
                        &mdash; {point.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <ImageLightbox
        src={preview?.src}
        alt={preview?.alt}
        caption={preview?.caption}
        onClose={() => setPreview(null)}
      />
    </section>
  );
};

export default CoreServicesSection;
