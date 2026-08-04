/**
 * Icon registry.
 *
 * Baserow stores icons as plain strings (the `Icono` field in AMENIDADES,
 * DESTACADOS, …). This maps those strings to lucide-react components so the CMS
 * can pick an icon by name without any code change.
 *
 * Keys are matched case-insensitively and ignore spaces / underscores / dashes,
 * so "shield-check", "shield_check", "ShieldCheck" and "shield check" all work.
 * Unknown / empty values fall back to `DEFAULT_ICON`.
 */
import {
  Sparkles,
  Sofa,
  Utensils,
  Waves,
  Fish,
  Armchair,
  Car,
  ShieldCheck,
  Users,
  TrendingUp,
  Award,
  Home,
  Check,
  CheckCircle2,
  Bed,
  Maximize,
  Layers,
  Compass,
  MapPin,
  Star,
  Building2,
  TreePine,
  Sun,
  Droplet,
  Wifi,
  Dumbbell,
  Wind,
  Wrench,
  Key,
  Grid2x2,
  LayoutGrid,
  type LucideIcon,
} from 'lucide-react';

export const DEFAULT_ICON: LucideIcon = Sparkles;

const ICONS: Record<string, LucideIcon> = {
  sparkles: Sparkles,
  sofa: Sofa,
  utensils: Utensils,
  kitchen: Utensils,
  waves: Waves,
  pool: Waves,
  fish: Fish,
  aquarium: Fish,
  armchair: Armchair,
  lounge: Armchair,
  car: Car,
  parking: Car,
  shieldcheck: ShieldCheck,
  shield: ShieldCheck,
  management: ShieldCheck,
  users: Users,
  trendingup: TrendingUp,
  trending: TrendingUp,
  award: Award,
  home: Home,
  check: Check,
  checkcircle: CheckCircle2,
  checkcircle2: CheckCircle2,
  furnished: Check,
  bed: Bed,
  bedroom: Bed,
  maximize: Maximize,
  layers: Layers,
  compass: Compass,
  mappin: MapPin,
  location: MapPin,
  star: Star,
  building: Building2,
  building2: Building2,
  tree: TreePine,
  treepine: TreePine,
  nature: TreePine,
  sun: Sun,
  droplet: Droplet,
  wifi: Wifi,
  dumbbell: Dumbbell,
  gym: Dumbbell,
  wind: Wind,
  ac: Wind,
  wrench: Wrench,
  key: Key,
  grid: Grid2x2,
  grid2x2: Grid2x2,
  layoutgrid: LayoutGrid,
};

/** Normalize a CMS icon string to a lookup key (lowercase, alnum only). */
const norm = (name?: string | null) =>
  (name || '').toLowerCase().replace(/[^a-z0-9]/g, '');

/** Resolve a Baserow icon string to a lucide component (never null). */
export function getIcon(name?: string | null): LucideIcon {
  return ICONS[norm(name)] || DEFAULT_ICON;
}
