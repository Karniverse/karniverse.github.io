export interface GreetingData {
  username: string;
  title: string;
  subTitle: string;
  resumeLink: string;
  displayGreeting: boolean;
}

export interface SocialLinkItem {
  id: string;
  label: string;
  url: string;
  handle?: string;
}

export interface SocialMediaLinks {
  github?: string;
  linkedin?: string;
  gmail?: string;
  gitlab?: string;
  facebook?: string;
  medium?: string;
  stackoverflow?: string;
  instagram?: string;
  twitter?: string;
  youtube?: string;
  discord?: string;
  twitch?: string;
  display: boolean;
}

export interface SoftwareSkill {
  skillName: string;
  fontAwesomeClassname: string;
}

export interface SkillsSection {
  title: string;
  subTitle: string;
  skills: string[];
  softwareSkills: SoftwareSkill[];
  display: boolean;
}

export interface SchoolEntry {
  schoolName: string;
  logo: string;
  subHeader: string;
  duration: string;
  desc: string;
  descBullets: string[];
}

export interface EducationInfo {
  display: boolean;
  schools: SchoolEntry[];
}

export interface ProficiencyBar {
  Stack: string;
  progressPercentage: string;
  numericValue: number;
}

export interface TechStackSection {
  viewSkillBars: boolean;
  experience: ProficiencyBar[];
  displayCodersrank: boolean;
}

export interface WorkExperienceEntry {
  role: string;
  company: string;
  companylogo: string;
  date: string;
  desc: string;
  descBullets: string[];
}

export interface WorkExperiencesSection {
  display: boolean;
  experience: WorkExperienceEntry[];
}

export interface FooterLink {
  name: string;
  url: string;
}

export interface BigProjectEntry {
  image: string;
  projectName: string;
  projectDesc: string;
  footerLink: FooterLink[];
}

export interface BigProjectsSection {
  title: string;
  subtitle: string;
  projects: BigProjectEntry[];
  display: boolean;
}

export interface AchievementCard {
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  footerLink: FooterLink[];
}

export interface AchievementSection {
  title: string;
  subtitle: string;
  achievementsCards: AchievementCard[];
  display: boolean;
}

export interface BlogEntry {
  url: string;
  title: string;
  description: string;
}

export interface BlogSection {
  title: string;
  subtitle: string;
  displayMediumBlogs: string;
  blogs: BlogEntry[];
  display: boolean;
}

export interface TalkEntry {
  title: string;
  subtitle: string;
  slides_url: string;
  event_url: string;
}

export interface TalkSection {
  title: string;
  subtitle: string;
  talks: TalkEntry[];
  display: boolean;
}

export interface PodcastSection {
  title: string;
  subtitle: string;
  podcast: string[];
  display: boolean;
}

export interface ResumeSection {
  title: string;
  subtitle: string;
  display: boolean;
}

export interface ContactInfo {
  title: string;
  subtitle: string;
  email_address: string;
}

export interface TwitterDetails {
  userName: string;
  display: boolean;
}

export interface PortfolioData {
  greeting: GreetingData;
  socialMediaLinks: SocialMediaLinks;
  socialList: SocialLinkItem[];
  skillsSection: SkillsSection;
  educationInfo: EducationInfo;
  techStack: TechStackSection;
  workExperiences: WorkExperiencesSection;
  openSource: {
    showGithubProfile: string;
    display: boolean;
  };
  bigProjects: BigProjectsSection;
  achievementSection: AchievementSection;
  blogSection: BlogSection;
  talkSection: TalkSection;
  podcastSection: PodcastSection;
  resumeSection: ResumeSection;
  contactInfo: ContactInfo;
  twitterDetails: TwitterDetails;
  isHireable: boolean;
}

export type FrameworkId =
  | "sveltekit"
  | "nextjs"
  | "react"
  | "vue"
  | "astro"
  | "solid"
  | "angular"
  | "lit";

export interface FrameworkMeta {
  id: FrameworkId;
  name: string;
  codename: string;
  paradigm: string;
  tagline: string;
  accent: string;
  badgeText: string;
}
