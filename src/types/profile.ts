export type SocialPlatform =
  | 'instagram'
  | 'facebook'
  | 'linkedin'
  | 'twitter'
  | 'github';

export interface SocialLink {
  readonly id: SocialPlatform;
  readonly name: string;
  readonly url: string;
  readonly icon: string;
}

export interface EducationEntry {
  readonly id: string;
  readonly nameKey: string;
  readonly specialityKey: string;
  readonly countryKey: string;
  readonly cityKey: string;
  readonly dateStartKey: string;
  readonly dateEndKey: string;
  readonly logo: string;
}

export interface CertificateEntry {
  readonly id: string;
  readonly nameKey: string;
  readonly preview: string;
  readonly link: string;
}

export interface JobEntry {
  readonly id: string;
  readonly companyKey: string;
  readonly companyName: string;
  readonly positionKey: string;
  readonly dateStartKey: string;
  readonly dateEndKey: string;
  readonly cityKey: string;
  readonly countryKey: string;
  readonly responsibilitiesKeys: readonly string[];
  readonly logo?: string;
  readonly initials?: string;
  readonly employmentTypeKey?: string;
}

export interface RecommendationEntry {
  readonly id: string;
  readonly author: string;
  readonly roleKey: string;
  readonly dateKey: string;
  readonly quoteKey: string;
}

export type ProjectProductionType = 'team' | 'individual';

export interface PortfolioProject {
  readonly id: string;
  readonly name: string;
  readonly url: string;
  readonly preview: string;
  readonly tech: readonly string[];
  readonly production: ProjectProductionType;
  readonly visible?: boolean;
}

export interface SkillItem {
  readonly id: string;
  readonly name: string;
  readonly nameKey?: string;
  readonly icon: string;
}

export type SkillCategory = 'tech' | 'soft';

export interface Profile {
  readonly nameKey: string;
  readonly roleKey: string;
  readonly email: string;
  readonly phone: string;
  readonly heroPortraits: readonly string[];
  readonly printPhoto: string;
  readonly aboutKeys: readonly string[];
  readonly socials: readonly SocialLink[];
  readonly education: readonly EducationEntry[];
  readonly certificates: readonly CertificateEntry[];
  readonly jobs: readonly JobEntry[];
  readonly recommendations: readonly RecommendationEntry[];
  readonly portfolios: readonly PortfolioProject[];
  readonly skills: Record<SkillCategory, readonly SkillItem[]>;
}
