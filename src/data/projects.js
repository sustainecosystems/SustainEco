// Central list of SustainEco Systems & Services Pvt. Ltd. assignments.
// Imported by both the Projects page grid and the home-page slider so the
// two stay in sync.
//
// Each project uses its own uploaded photograph, named after the assignment.
// These images are used for the Projects section only.

const IMAGES = {
  solidWasteBaseline: new URL(
    '../assets/images/Solid Waste Management Baseline Assessment.png',
    import.meta.url,
  ).href,
  realTimeDashboard: new URL(
    '../assets/images/Real-Time Waste Data IT Dashboard.png',
    import.meta.url,
  ).href,
  dprDakpatthar: new URL(
    '../assets/images/DPR for Legacy Waste, Dakpatthar.png',
    import.meta.url,
  ).href,
  iccSurvey: new URL(
    '../assets/images/ICC Cricket Fan Engagement Survey.jpg',
    import.meta.url,
  ).href,
  dprGarur: new URL(
    '../assets/images/DPR for Legacy Waste, Garur.png',
    import.meta.url,
  ).href,
  integratedWasteBaseline: new URL(
    '../assets/images/Integrated Waste Management Baseline Assessment.png',
    import.meta.url,
  ).href,
  dprChamiyala: new URL(
    '../assets/images/DPR for Legacy Waste, Chamiyala.png',
    import.meta.url,
  ).href,
  recycledBins: new URL(
    '../assets/images/Recycled Plastic Bin Supply.jpeg',
    import.meta.url,
  ).href,
  mrfAudit: new URL(
    '../assets/images/Material Recovery Facility Site Visit & EHS Audit.jpg',
    import.meta.url,
  ).href,
  wasteOperationsApp: new URL(
    '../assets/images/Waste Operations Tracking System.png',
    import.meta.url,
  ).href,
  wasteCollectionApp: new URL(
    '../assets/images/Waste Collection Request Application.png',
    import.meta.url,
  ).href,
  mswCharacterisation: new URL(
    '../assets/images/MSW Characterisation & Quantification Study.jpeg',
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
    logo_url: IMAGES.solidWasteBaseline,
  },
  {
    id: 2,
    title: 'Real-Time Waste Data IT Dashboard',
    description:
      'Development of a real-time IT dashboard for waste data, prepared for the client organisation.',
    location: 'Ayodhya, Uttar Pradesh',
    client: 'Chintan Environmental Research and Action Group',
    timeline: 'Oct 2025 – Dec 2025',
    logo_url: IMAGES.realTimeDashboard,
  },
  {
    id: 3,
    title: 'DPR for Legacy Waste, Dakpatthar',
    description:
      'Preparation of a Detailed Project Report for legacy waste deposited at the waste processing site of Vikasnagar Nagar Palika Parishad at Dakpatthar.',
    location: 'Vikasnagar, Uttarakhand',
    client: 'Green Infrastructure Solutions',
    timeline: 'Feb 2026 – Mar 2026',
    logo_url: IMAGES.dprDakpatthar,
  },
  {
    id: 4,
    title: 'ICC Cricket Fan Engagement Survey',
    description:
      'Consultancy services for a quantitative survey on ICC cricket fan engagement.',
    location: 'United Arab Emirates & South Africa',
    client: 'Researchroma Analytics Private Limited',
    timeline: 'Mar 2026 – Apr 2026',
    logo_url: IMAGES.iccSurvey,
  },
  {
    id: 5,
    title: 'DPR for Legacy Waste, Garur',
    description:
      'Preparation of a Detailed Project Report for legacy waste deposited at the waste processing site of Garur Nagar Panchayat.',
    location: 'Bageshwar, Uttarakhand',
    client: 'Green Infrastructure Solutions',
    timeline: 'Mar 2026 – Apr 2026',
    logo_url: IMAGES.dprGarur,
  },
  {
    id: 6,
    title: 'Integrated Waste Management Baseline Assessment',
    description:
      'Consultancy services for a baseline assessment of integrated waste management in Bhiwapur and Wanadongri.',
    location: 'Nagpur, Maharashtra',
    client: 'Chintan Environmental Research and Action Group',
    timeline: 'Apr 2026 – Jun 2026',
    logo_url: IMAGES.integratedWasteBaseline,
  },
  {
    id: 7,
    title: 'DPR for Legacy Waste, Chamiyala',
    description:
      'Preparation of a Detailed Project Report for legacy waste deposited at the waste processing site of Chamiyala Nagar Panchayat.',
    location: 'Tehri Garhwal, Uttarakhand',
    client: 'Green Infrastructure Solutions',
    timeline: 'May 2026 – Jun 2026',
    logo_url: IMAGES.dprChamiyala,
  },
  {
    id: 8,
    title: 'Recycled Plastic Bin Supply',
    description:
      'Consultancy services for the supply of recycled plastic bins at the NBCC office, New Delhi.',
    location: 'NCT of Delhi',
    client: 'Invainfra Private Limited',
    timeline: 'Oct 2026',
    logo_url: IMAGES.recycledBins,
  },
  {
    id: 9,
    title: 'Material Recovery Facility: Site Visit & EHS Audit',
    description:
      'Consultancy services for a site visit and Environment, Health and Safety (EHS) audit of a Material Recovery Facility.',
    location: 'Lucknow, Uttar Pradesh',
    client: 'Manoj Garg',
    timeline: 'Nov 2026 – Present',
    logo_url: IMAGES.mrfAudit,
  },
  {
    id: 10,
    title: 'Waste Operations Tracking System',
    description:
      'End-to-end design, development, testing, deployment, documentation, training and handover, including first-year India-based cloud hosting.',
    location: 'NCT of Delhi',
    client: 'Chintan Environmental Research and Action Group',
    timeline: 'Nov 2026 – Present',
    logo_url: IMAGES.wasteOperationsApp,
  },
  {
    id: 11,
    title: 'MSW Characterisation & Quantification Study',
    description:
      'Study of Municipal Solid Waste (MSW) characterisation and quantification across 144 wards under 16 boroughs of Kolkata Municipal Corporation.',
    location: 'Kolkata, West Bengal',
    client: 'JSB Growtech',
    timeline: 'Nov 2026 – Present',
    logo_url: IMAGES.mswCharacterisation,
  },
  {
    id: 12,
    title: 'Waste Collection Request Application',
    description:
      'Design, development, testing, deployment, documentation, training and handover of the application for “RRR on Wheels”.',
    location: 'NCT of Delhi',
    client: 'Chintan Environmental Research and Action Group',
    timeline: 'Nov 2026 – Present',
    logo_url: IMAGES.wasteCollectionApp,
  },
];

export default PROJECTS;
