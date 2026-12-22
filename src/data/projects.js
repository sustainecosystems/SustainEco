// Central list of SustainEco Systems & Services Pvt. Ltd. assignments.
// Imported by both the Projects page grid and the home-page slider so the
// two stay in sync.

const IMAGES = {
  fieldSurvey: new URL(
    '../assets/images/Baseline Assessment and IT Dashboard Development – Ayodhya City (Uttar Pradesh).jpeg',
    import.meta.url,
  ).href,
  dashboard: new URL(
    '../assets/images/GIS Mapping & Real-Time Data Dashboards.jpeg',
    import.meta.url,
  ).href,
  hillTown: new URL(
    '../assets/images/Detailed Project Report for Legacy Waste Remediation – Lansdowne Cantonment (Uttarakhand,.jpeg',
    import.meta.url,
  ).href,
  riverTown: new URL(
    '../assets/images/Waste Characterization Study – Haldwani Kathgodam Nagar Nigam (Uttarakhand, 2025).jpeg',
    import.meta.url,
  ).href,
  dumpsite: new URL(
    '../assets/images/Legacy Waste DPR – Makhdumpur, Meerut (Uttar Pradesh, 2023).jpeg',
    import.meta.url,
  ).href,
  collection: new URL(
    '../assets/images/Waste Management & Circular Economy.jpeg',
    import.meta.url,
  ).href,
};

export const PROJECTS = [
  {
    id: 1,
    title: 'Solid Waste Management Baseline Assessment',
    description:
      'Consultancy services for a baseline assessment of solid waste management across four wards of Ayodhya city.',
    location: 'Ayodhya, Uttar Pradesh',
    client: 'Chintan Environmental Research and Action Group',
    timeline: 'Oct 2025 – Dec 2025',
    logo_url: IMAGES.fieldSurvey,
  },
  {
    id: 2,
    title: 'Real-Time Waste Data IT Dashboard',
    description:
      'Development of a real-time IT dashboard for waste data, prepared for the client organisation.',
    location: 'Ayodhya, Uttar Pradesh',
    client: 'Chintan Environmental Research and Action Group',
    timeline: 'Oct 2025 – Dec 2025',
    logo_url: IMAGES.dashboard,
  },
  {
    id: 3,
    title: 'DPR for Legacy Waste, Dakpatthar',
    description:
      'Preparation of a Detailed Project Report for legacy waste deposited at the waste processing site of Vikasnagar Nagar Palika Parishad at Dakpatthar.',
    location: 'Vikasnagar, Uttarakhand',
    client: 'Green Infrastructure Solutions',
    timeline: 'Feb 2026 – Mar 2026',
    logo_url: IMAGES.hillTown,
  },
  {
    id: 4,
    title: 'ICC Cricket Fan Engagement Survey',
    description: 'Consultancy services for a quantitative survey on ICC cricket fan engagement.',
    location: 'United Arab Emirates & South Africa',
    client: 'Researchroma Analytics Private Limited',
    timeline: 'Mar 2026 – Apr 2026',
    logo_url:
      'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 5,
    title: 'DPR for Legacy Waste, Garur',
    description:
      'Preparation of a Detailed Project Report for legacy waste deposited at the waste processing site of Garur Nagar Panchayat.',
    location: 'Bageshwar, Uttarakhand',
    client: 'Green Infrastructure Solutions',
    timeline: 'Mar 2026 – Apr 2026',
    logo_url: IMAGES.riverTown,
  },
  {
    id: 6,
    title: 'Integrated Waste Management Baseline Assessment',
    description:
      'Consultancy services for a baseline assessment of integrated waste management in Bhiwapur and Wanadongri.',
    location: 'Nagpur, Maharashtra',
    client: 'Chintan Environmental Research and Action Group',
    timeline: 'Apr 2026 – Jun 2026',
    logo_url: IMAGES.fieldSurvey,
  },
  {
    id: 7,
    title: 'DPR for Legacy Waste, Chamiyala',
    description:
      'Preparation of a Detailed Project Report for legacy waste deposited at the waste processing site of Chamiyala Nagar Panchayat.',
    location: 'Tehri Garhwal, Uttarakhand',
    client: 'Green Infrastructure Solutions',
    timeline: 'May 2026 – Jun 2026',
    logo_url: IMAGES.hillTown,
  },
  {
    id: 8,
    title: 'Recycled Plastic Bin Supply',
    description:
      'Consultancy services for the supply of recycled plastic bins at the NBCC office, New Delhi.',
    location: 'NCT of Delhi',
    client: 'Invainfra Private Limited',
    timeline: 'Oct 2026',
    logo_url: IMAGES.collection,
  },
  {
    id: 9,
    title: 'Material Recovery Facility: Site Visit & EHS Audit',
    description:
      'Consultancy services for a site visit and Environment, Health and Safety (EHS) audit of a Material Recovery Facility.',
    location: 'Lucknow, Uttar Pradesh',
    client: 'Manoj Garg',
    timeline: 'Nov 2026 – Present',
    logo_url: IMAGES.dumpsite,
  },
  {
    id: 10,
    title: 'Waste Operations Tracking System',
    description:
      'End-to-end design, development, testing, deployment, documentation, training and handover, including first-year India-based cloud hosting.',
    location: 'NCT of Delhi',
    client: 'Chintan Environmental Research and Action Group',
    timeline: 'Nov 2026 – Present',
    logo_url: IMAGES.dashboard,
  },
  {
    id: 11,
    title: 'MSW Characterisation & Quantification Study',
    description:
      'Study of Municipal Solid Waste (MSW) characterisation and quantification across 144 wards under 16 boroughs of Kolkata Municipal Corporation.',
    location: 'Kolkata, West Bengal',
    client: 'JSB Growtech',
    timeline: 'Nov 2026 – Present',
    logo_url:
      'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 12,
    title: 'Waste Collection Request Application',
    description:
      'Design, development, testing, deployment, documentation, training and handover of the application for “RRR on Wheels”.',
    location: 'NCT of Delhi',
    client: 'Chintan Environmental Research and Action Group',
    timeline: 'Nov 2026 – Present',
    logo_url:
      'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1200&q=80',
  },
];

export default PROJECTS;
