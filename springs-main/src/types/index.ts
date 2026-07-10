export interface Leader {
  name: string;
  role: string;
  bio: string;
  initials: string;
  color: string;
}

export interface Program {
  id: string;
  pillar: string;
  title: string;
  description: string;
  activities: string[];
  metric: string;
  metricLabel: string;
  icon: string;
  accountability: string;
}

export interface ImpactMetric {
  value: string;
  label: string;
  sub?: string;
}

export interface DonationTier {
  amount: number;
  label: string;
  impact: string;
}

export interface GovernanceSection {
  title: string;
  articles: string[];
}

export interface MembershipTier {
  name: string;
  description: string;
  contribution: string;
  privileges: string[];
  highlight?: boolean;
}

export type NavPage = 'home' | 'about' | 'programs' | 'membership' | 'contact';
