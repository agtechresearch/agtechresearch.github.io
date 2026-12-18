export type ResearchDomain =
  | 'Robotics & Harvesting'
  | 'Computer Vision'
  | 'Greenhouse & Energy'
  | 'Sensing & AI';

export type PublicationType =
  | 'journal-intl'
  | 'conf-intl'
  | 'journal-dom'
  | 'conf-dom'
  | 'preprint';

export type PresentationFormat =
  | 'journal'
  | 'workshop'
  | 'proceedings'
  | 'preprint'
  | 'oral'
  | 'poster';

export interface SiteMetric {
  label: string;
  value: string;
  sublabel: string;
}

export interface ResearchPillar {
  id: string;
  code: string;
  title: string;
  subtitle?: string;
  domain: ResearchDomain;
  description: string;
  keywords: string[];
  figure: string;
  figureCaption: string;
}

export interface HeroShowcasePhoto {
  src: string;
  alt: string;
  caption?: string;
}

export interface RoboticPlatform {
  id: string;
  name: string;
  category: string;
  kind?: 'hardware' | 'simulation';
  description: string;
  specs: string[];
  image?: string;
  imageCaption?: string;
}

export interface SiteConfig {
  labName: string;
  shortName: string;
  fullTitle: string;
  affiliation: string;
  university: string;
  partnerName: string;
  tagline: string;
  heroTitle: string;
  heroHighlight: string;
  heroDescription: string;
  heroPhotos: HeroShowcasePhoto[];
  metrics: SiteMetric[];
  pillars: ResearchPillar[];
  platforms: RoboticPlatform[];
  funders: { acronym: string; name: string }[];
  contact: {
    building: string;
    addressLines: string[];
    email: string;
    phone: string;
    googleScholarUrl: string;
    orcidUrl: string;
    githubOrgUrl: string;
  };
  recruiting: {
    headline: string;
    summary: string;
    tracks: string[];
  };
}

export interface PIProfile {
  name: string;
  koreanName: string;
  title: string;
  department: string;
  university: string;
  secondaryRole?: string;
  photo: string;
  email: string;
  phone: string;
  office: string;
  bio: string;
  researchInterests: string[];
  education: {
    degree: string;
    field: string;
    institution: string;
    country?: string;
  }[];
  experience: {
    period: string;
    role: string;
    organization: string;
  }[];
  links: {
    googleScholar?: string;
    orcid?: string;
    github?: string;
  };
}

export type MemberGroup = 'phd' | 'masters' | 'undergrad' | 'staff';

export interface Member {
  id: string;
  name: string;
  koreanName: string;
  group: MemberGroup;
  role: string;
  period: string;
  photo?: string;
  initials: string;
  researchTopics: string[];
  links?: {
    website?: string;
    email?: string;
    github?: string;
    linkedin?: string;
    scholar?: string;
    orcid?: string;
  };
}

export interface Alumnus {
  id: string;
  name: string;
  koreanName: string;
  degree: 'Postdoc' | 'Ph.D.' | 'M.S.' | 'B.S. / Research Intern';
  cohort: string;
  period: string;
  photo?: string;
  initials: string;
  researchTopic: string;
  currentPosition?: string;
  links?: {
    linkedin?: string;
    github?: string;
  };
}

export interface Publication {
  id: string;
  year: number;
  type: PublicationType;
  format?: PresentationFormat;
  title: string;
  authors: string[];
  labAuthors: string[];
  correspondingAuthors?: string[];
  venue: string;
  venueDetail?: string;
  indexing?: 'SCIE' | 'WoS (ESCI) · Scopus' | 'ESCI' | 'Scopus' | 'IEEE' | 'ASABE' | 'ActaHortic' | 'KCI' | 'KCI / Domestic' | 'arXiv';
  domains: ResearchDomain[];
  doi?: string;
  url?: string;
  urlLabel?: string;
  award?: string;
  projectId?: string;
  featured?: boolean;
  bibtex?: string;
}

export interface Project {
  id: string;
  title: string;
  shortTitle: string;
  status: 'ongoing' | 'completed';
  domain?: ResearchDomain;
  funder: string;
  grantNo?: string;
  period: string;
}

export interface AwardItem {
  id: string;
  year: number;
  date?: string;
  scope: 'International' | 'National';
  title: string;
  organization: string;
  recipients: string;
  description: string;
  relatedPaperTitle?: string;
  relatedDoi?: string;
  featured?: boolean;
}

export interface ScholarshipItem {
  id: string;
  year: number;
  date?: string;
  program: string;
  sponsor: string;
  grantSummary?: string;
  recipients: {
    name: string;
    degree: string;
    note?: string;
  }[];
  description: string;
  linkUrl?: string;
  linkLabel?: string;
}

export type MilestoneCategory =
  | 'Award & Honor'
  | 'Scholarship'
  | 'Patent & Tech Transfer'
  | 'International Conference'
  | 'Domestic Conference'
  | 'Field & Robotics';

export interface GalleryPhoto {
  src: string;
  caption: string;
  alt?: string;
}

export interface MilestoneItem {
  id: string;
  year: number;
  date: string;
  category: MilestoneCategory;
  title: string;
  subtitle?: string;
  organization?: string;
  location?: string;
  people?: string[];
  badge?: string;
  description?: string;
  image?: string;
  images?: GalleryPhoto[];
  legacyIds?: string[];
  linkUrl?: string;
  linkLabel?: string;
  featured?: boolean;
}
