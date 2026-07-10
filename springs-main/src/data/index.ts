import type { Leader, ImpactMetric, DonationTier, GovernanceSection, MembershipTier, Program } from '../types';

export const LEADERS: Leader[] = [
  {
    name: 'Milo Augustine',
    role: 'Board Chairperson',
    bio: 'A long-standing advocate for refugee rights in Kakuma, Milo leads strategic direction and community partnerships, ensuring the organization stays true to its refugee-led mandate.',
    initials: 'MA',
    color: 'from-emerald-700 to-emerald-500',
  },
  {
    name: 'Neema Furaha',
    role: 'Secretary General',
    bio: 'Neema oversees governance documentation, communications, and programme reporting. She coordinates membership activities and ensures board resolutions are faithfully recorded.',
    initials: 'NF',
    color: 'from-amber-700 to-amber-500',
  },
  {
    name: 'Gatluak Deng',
    role: 'Treasurer',
    bio: 'Gatluak manages financial accountability, dual-signatory oversight, and VSLA record-keeping. His rigorous approach underpins donor confidence in Springs Of Hope.',
    initials: 'GD',
    color: 'from-sky-700 to-sky-500',
  },
  {
    name: 'Fr. Joseph Karimi',
    role: 'Patron & Advisor',
    bio: 'Father Joseph provides moral authority and strategic counsel drawn from decades of community development work in Turkana County and across the East African region.',
    initials: 'JK',
    color: 'from-rose-700 to-rose-500',
  },
];

export const IMPACT_METRICS: ImpactMetric[] = [
  { value: '1,500+', label: 'Shade Seedlings Planted', sub: 'Kakuma Reforestation Belt' },
  { value: '24', label: 'Tailoring Graduates', sub: 'Current Cohort' },
  { value: '200+', label: 'Active VSLA Members', sub: 'Savings & Credit Circles' },
  { value: '3', label: 'Programme Pillars', sub: 'Integrated Impact Model' },
  { value: '2026', label: 'Legally Constituted', sub: 'March 30 Adoption' },
  { value: '18+', label: 'Community Members', sub: 'Kakuma & Kalobeyei' },
];

export const DONATION_TIERS: DonationTier[] = [
  { amount: 1500, label: 'Seedling Sponsor', impact: 'Plants 5 shade seedlings in the Kakuma reforestation belt' },
  { amount: 3000, label: 'Literacy Backer', impact: 'Supplies literacy booklets for 3 adult learners for one month' },
  { amount: 5000, label: 'Skills Builder', impact: 'Provides a complete sewing kit for one tailoring trainee' },
  { amount: 8000, label: 'VSLA Champion', impact: 'Seeds a savings cycle for one VSLA sub-group for a month' },
  { amount: 12000, label: 'Programme Pillar', impact: 'Covers one month of counselling services for 10 households' },
];

export const GOVERNANCE_SECTIONS: GovernanceSection[] = [
  {
    title: 'Article 1 — Name & Identity',
    articles: [
      'The organization shall be known as Springs Of Hope Organization.',
      'It is a Refugee-Led Organization (RLO) constituted under Kenyan civil society norms.',
      'The registered address is Kakuma 2, Zone 1, Block 6, Turkana County, Kenya.',
    ],
  },
  {
    title: 'Article 3 — Objectives',
    articles: [
      'To promote socio-economic empowerment among refugee and host communities.',
      'To facilitate access to education, vocational training, and mental health support.',
      'To advance environmental sustainability through reforestation and clean energy.',
      'To foster community cohesion between refugees and host nationals.',
    ],
  },
  {
    title: 'Article 7 — Membership',
    articles: [
      'Ordinary Membership is open to residents of Kakuma or Kalobeyei aged 18 years and above.',
      'Members pay a nominal contribution of KES 200 per month.',
      'Executive Members are elected annually by the General Assembly.',
      'Honorary Members may be co-opted by the Board for exceptional contribution.',
    ],
  },
  {
    title: 'Article 11 — Financial Safety',
    articles: [
      'No withdrawal shall be authorized without dual commercial signatories.',
      'Required signatories: Chairperson AND either Treasurer or Secretary.',
      'All expenditure above KES 10,000 must be preceded by a Board minute.',
      'An independent financial review shall be conducted every six months.',
    ],
  },
  {
    title: 'Article 14 — Amendments',
    articles: [
      'Amendments to these bylaws require a two-thirds majority of the General Assembly.',
      'Proposed amendments must be circulated at least 21 days before the meeting.',
      'Emergency amendments may be passed by the Board subject to ratification.',
    ],
  },
];

export const PROGRAMS: Program[] = [
  {
    id: 'livelihoods',
    pillar: 'Pillar 1',
    title: 'Livelihoods & Economic Empowerment',
    description: 'We operate Village Savings and Loan Associations (VSLAs) alongside vocational trade workshops that give members marketable skills and seed capital to start income-generating enterprises.',
    activities: [
      'VSLA savings and credit circles',
      'Tailoring & fashion design workshops',
      'Small-business mentorship programme',
      'Market linkage and trade fairs',
    ],
    metric: '24',
    metricLabel: 'Tailoring graduates this cohort',
    icon: 'briefcase',
    accountability: 'Monthly VSLA ledger audits with dual signatories. Graduation certificates issued only after market-ready assessment by independent examiner.',
  },
  {
    id: 'education',
    pillar: 'Pillar 2',
    title: 'Education, Wellbeing & Protection',
    description: 'Literacy support, psychosocial counselling, and community health outreach reduce barriers that prevent refugees from accessing formal services and sustaining stable livelihoods.',
    activities: [
      'Adult literacy and numeracy classes',
      'Psychosocial counselling sessions',
      'GBV awareness and prevention workshops',
      'Child-friendly learning support',
    ],
    metric: '300+',
    metricLabel: 'Beneficiaries served this year',
    icon: 'book-open',
    accountability: 'Session attendance registers cross-referenced with community headcounts. Counsellor case notes reviewed monthly by a qualified social worker supervisor.',
  },
  {
    id: 'environment',
    pillar: 'Pillar 3',
    title: 'Environment & Climate Resilience',
    description: 'Kakuma sits in a dryland ecosystem under severe desertification pressure. Springs Of Hope counters this through shade-tree planting campaigns, clean cookstove distribution, and climate education.',
    activities: [
      'Shade seedling nursery and planting',
      'Clean cookstove distribution',
      'Climate resilience community training',
      'Soil conservation demonstrations',
    ],
    metric: '1,500+',
    metricLabel: 'Seedlings planted this season',
    icon: 'leaf',
    accountability: 'GPS-tagged seedling survival surveys at 30 and 90 days post-planting. Cookstove adoption verified through household spot-checks by programme officer.',
  },
];

export const MEMBERSHIP_TIERS: MembershipTier[] = [
  {
    name: 'Ordinary Member',
    description: "Open to any resident of Kakuma or Kalobeyei settlement aged 18 and above who subscribes to the organization's objectives.",
    contribution: 'KES 200 / month',
    privileges: [
      'Full voting rights at General Assembly',
      'Access to VSLA savings circles',
      'Priority enrolment in training programmes',
      'Community welfare support',
    ],
  },
  {
    name: 'Executive Member',
    description: 'Elected annually by the General Assembly from Ordinary Members who have served at least one full year and demonstrated leadership.',
    contribution: 'KES 500 / month',
    privileges: [
      'Board representation and decision-making',
      'Signatory authority (per Article 11)',
      'Access to capacity-building seminars',
      'Priority referral for external partnerships',
    ],
    highlight: true,
  },
  {
    name: 'Honorary Member',
    description: 'Co-opted by the Board for individuals or organizations who make exceptional non-financial or financial contributions to the mission.',
    contribution: 'Voluntary / In-kind',
    privileges: [
      'Advisory engagement with the Board',
      'Public recognition at annual events',
      'Invitation to programme monitoring visits',
      'Named acknowledgement in annual report',
    ],
  },
];
