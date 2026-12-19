import brandsRaw from '../../../../data/brands.json';

export interface BrandPlan {
  name: string;
  trafficGB: number | null;
  monthPrice: number | null;
  quarterPrice: number | null;
  halfYearPrice: number | null;
  yearPrice: number | null;
  onetimePrice: number | null;
  deviceLimit: number | null;
  note: string;
}

export interface BrandRecord {
  id: string;
  rank: number;
  name: string;
  englishName: string;
  featured: boolean;
  logo: string;
  slug: string;
  officialUrl: string | null;
  panelUrl: string | null;
  affiliateUrl: string;
  introduction: string;
  brandPositioning: string;
  plans: BrandPlan[];
  plansStatus: string;
  startingMonthlyPrice: number | null;
  startingYearlyPrice: number | null;
  traffic: string;
  billingCycle: string;
  multiplier: string;
  routeType: string;
  regions: string;
  clients: string;
  deviceLimit: string;
  refundPolicy: string;
  support: string;
  advantages: string[];
  limitations: string[];
  suitableUsers: string;
  unsuitableUsers: string;
  sources: string[];
  verificationStatus: string;
  lastVerified: string;
  updateHistory: { date: string; note: string }[];
}

export const brandsData: BrandRecord[] = brandsRaw as BrandRecord[];

export function getFeaturedBrand(): BrandRecord {
  return brandsData.find((b) => b.featured) || brandsData[0];
}

export function getBrandBySlug(slug: string): BrandRecord | undefined {
  return brandsData.find((b) => b.slug === slug || b.id === slug);
}

export function formatPrice(v: number | null): string {
  return v !== null ? `¥${v}` : '待核实';
}

export function calcPerGb(price: number | null, gb: number | null): string {
  if (price === null || !gb || gb <= 0) return '待核实';
  return `¥${(price / gb).toFixed(2)}/GB`;
}
