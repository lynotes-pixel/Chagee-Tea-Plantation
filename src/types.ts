export type Rarity = 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';

export interface Cultivar {
  id: string;
  name: string;
  chineseName: string;
  rarity: Rarity;
  minYield: number;
  maxYield: number;
  pointValuePerLeaf: number;
  description: string;
  signatureDrink: string;
  color: string;
  accentColor: string;
  iconType: string;
}

export interface SeedItem {
  id: string;
  cultivarId: string;
  collectedAt: number;
}

export interface PlantedCrop {
  id: string;
  cultivarId: string;
  plantedAtDay: number;
  currentDay: number; // 0 to 15
  wateredToday: boolean;
  totalWateredDays: number; // 0 to 15 (needs 15 to harvest)
  lastWateredDate: string; // ISO or date string
  isReadyForHarvest: boolean;
}

export interface GardenPlot {
  id: number;
  isUnlocked: boolean;
  unlockCostPoints: number;
  crop: PlantedCrop | null;
}

export interface UserInventory {
  seeds: SeedItem[]; // Max 10 items
  leafCounts: Record<string, number>; // cultivarId -> count
}

export type VoucherType = 'cash' | 'drink' | 'merch' | 'discount';

export interface VoucherTemplate {
  id: string;
  title: string;
  chineseTitle: string;
  category: VoucherType;
  pointsCost: number;
  cashValue?: number; // e.g. $5.00
  originalValue: string;
  description: string;
  terms: string[];
  imageUrl?: string;
  badge?: string;
}

export interface RedeemedVoucher {
  id: string;
  templateId: string;
  code: string;
  title: string;
  chineseTitle: string;
  category: VoucherType;
  redeemedAt: number;
  expiresAt: number;
  isUsed: boolean;
  qrValue: string;
}

export interface Quest {
  id: string;
  title: string;
  description: string;
  rewardPoints: number;
  rewardWater: number;
  completed: boolean;
  claimed: boolean;
  type: 'daily_water' | 'forage_seed' | 'harvest_plant' | 'exchange_leaves';
}

export interface AppState {
  currentDaySimulation: number;
  memberTier: string;
  memberName: string;
  points: number;
  waterPails: number;
  lastDailyClaimDay: number;
  plots: GardenPlot[];
  inventory: UserInventory;
  redeemedVouchers: RedeemedVoucher[];
  quests: Quest[];
  totalHarvestsCount: number;
  totalLeavesGathered: number;
  totalPointsEarned: number;
}
