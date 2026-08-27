import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  AppState,
  GardenPlot,
  PlantedCrop,
  SeedItem,
  VoucherTemplate,
  RedeemedVoucher,
} from '../types';
import { CULTIVARS, CULTIVAR_LIST, SEED_MAX_CAPACITY, DAYS_TO_HARVEST, WATER_PAIL_POINT_COST } from '../data/cultivars';
import { INITIAL_QUESTS, VOUCHER_TEMPLATES } from '../data/vouchers';
import confetti from 'canvas-confetti';

const STORAGE_KEY = 'chagee_plantation_state_v1';

const INITIAL_PLOTS: GardenPlot[] = [
  {
    id: 1,
    isUnlocked: true,
    unlockCostPoints: 0,
    crop: {
      id: 'crop_init_1',
      cultivarId: 'jasmine_snow',
      plantedAtDay: 1,
      currentDay: 8,
      wateredToday: true,
      totalWateredDays: 8,
      lastWateredDate: new Date().toISOString(),
      isReadyForHarvest: false,
    },
  },
  {
    id: 2,
    isUnlocked: true,
    unlockCostPoints: 0,
    crop: {
      id: 'crop_init_2',
      cultivarId: 'tie_guan_yin',
      plantedAtDay: 1,
      currentDay: 14,
      wateredToday: false,
      totalWateredDays: 14,
      lastWateredDate: '',
      isReadyForHarvest: false,
    },
  },
  {
    id: 3,
    isUnlocked: true,
    unlockCostPoints: 0,
    crop: null, // Ready to plant
  },
  {
    id: 4,
    isUnlocked: false,
    unlockCostPoints: 300,
    crop: null,
  },
  {
    id: 5,
    isUnlocked: false,
    unlockCostPoints: 600,
    crop: null,
  },
  {
    id: 6,
    isUnlocked: false,
    unlockCostPoints: 1000,
    crop: null,
  },
  {
    id: 7,
    isUnlocked: false,
    unlockCostPoints: 1500,
    crop: null,
  },
  {
    id: 8,
    isUnlocked: false,
    unlockCostPoints: 2200,
    crop: null,
  },
  {
    id: 9,
    isUnlocked: false,
    unlockCostPoints: 3000,
    crop: null,
  },
];

const INITIAL_STATE: AppState = {
  currentDaySimulation: 1,
  memberTier: 'Imperial Gold Master (尊享金卡)',
  memberName: 'Tea Connoisseur',
  points: 1250,
  waterPails: 2,
  lastDailyClaimDay: 1,
  plots: INITIAL_PLOTS,
  inventory: {
    seeds: [
      { id: 'seed_1', cultivarId: 'jasmine_snow', collectedAt: Date.now() - 3600000 },
      { id: 'seed_2', cultivarId: 'yunnan_dianhong', collectedAt: Date.now() - 7200000 },
      { id: 'seed_3', cultivarId: 'royal_da_hong_pao', collectedAt: Date.now() - 10800000 },
    ],
    leafCounts: {
      jasmine_snow: 65,
      tie_guan_yin: 40,
      yunnan_dianhong: 25,
      white_peony: 15,
      camellia_mountain: 0,
      royal_da_hong_pao: 10,
    },
  },
  redeemedVouchers: [],
  quests: INITIAL_QUESTS,
  totalHarvestsCount: 2,
  totalLeavesGathered: 155,
  totalPointsEarned: 2450,
};

interface NotificationMessage {
  id: string;
  type: 'success' | 'info' | 'warning' | 'harvest';
  title: string;
  message: string;
}

interface GameContextType {
  state: AppState;
  notifications: NotificationMessage[];
  dismissNotification: (id: string) => void;
  showToast: (title: string, message: string, type?: 'success' | 'info' | 'warning' | 'harvest') => void;
  // Watering
  waterPlot: (plotId: number) => boolean;
  waterAllPlots: () => void;
  buyWaterPails: (quantity: number) => boolean;
  // Planting & Garden Expansion
  plantSeed: (plotId: number, seedId: string) => boolean;
  unlockPlot: (plotId: number) => boolean;
  // Foraging
  collectSeedFromField: (cultivarId?: string) => { success: boolean; seed?: SeedItem; reason?: string };
  // Harvesting
  harvestPlot: (plotId: number) => { success: boolean; yieldCount: number; cultivarName: string } | null;
  // Tea Leaf Exchange & Rewards
  exchangeLeavesForPoints: (cultivarId: string, count: number) => boolean;
  exchangeAllLeavesForPoints: () => number;
  redeemVoucher: (template: VoucherTemplate) => boolean;
  useVoucher: (voucherId: string) => boolean;
  // Day Simulation & Daily tasks
  advanceNextDay: () => void;
  claimQuest: (questId: string) => void;
  resetGame: () => void;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // ignore
    }
    return INITIAL_STATE;
  });

  const [notifications, setNotifications] = useState<NotificationMessage[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore
    }
  }, [state]);

  const showToast = (
    title: string,
    message: string,
    type: 'success' | 'info' | 'warning' | 'harvest' = 'info'
  ) => {
    const newNotif: NotificationMessage = {
      id: Math.random().toString(36).substring(2, 9),
      type,
      title,
      message,
    };
    setNotifications((prev) => [newNotif, ...prev.slice(0, 4)]);

    setTimeout(() => {
      setNotifications((prev) => prev.filter((n) => n.id !== newNotif.id));
    }, 4500);
  };

  const dismissNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  // Water a single plot
  const waterPlot = (plotId: number): boolean => {
    const plot = state.plots.find((p) => p.id === plotId);
    if (!plot || !plot.isUnlocked || !plot.crop) {
      showToast('No Plant', 'This plot does not have an active tea plant to water.', 'warning');
      return false;
    }

    if (plot.crop.wateredToday) {
      showToast('Already Watered Today', 'This tea plant is already hydrated for today. Advance to the next day to water again!', 'info');
      return false;
    }

    if (state.waterPails < 1) {
      showToast('Out of Water Pails', 'You need a pail of water. Exchange points or claim daily water to continue!', 'warning');
      return false;
    }

    const newWateredDays = plot.crop.totalWateredDays + 1;
    const isReady = newWateredDays >= DAYS_TO_HARVEST;

    setState((prev) => {
      const updatedPlots = prev.plots.map((p) => {
        if (p.id === plotId && p.crop) {
          return {
            ...p,
            crop: {
              ...p.crop,
              wateredToday: true,
              totalWateredDays: newWateredDays,
              currentDay: Math.min(newWateredDays, DAYS_TO_HARVEST),
              lastWateredDate: new Date().toISOString(),
              isReadyForHarvest: isReady,
            },
          };
        }
        return p;
      });

      // Update quests
      const updatedQuests = prev.quests.map((q) => {
        if (q.type === 'daily_water') {
          return { ...q, completed: true };
        }
        return q;
      });

      return {
        ...prev,
        waterPails: prev.waterPails - 1,
        plots: updatedPlots,
        quests: updatedQuests,
      };
    });

    const cultivar = CULTIVARS[plot.crop.cultivarId];
    if (isReady) {
      showToast('🌿 Harvest Ready!', `${cultivar.name} has completed 15 days of watering and is ready to harvest!`, 'harvest');
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#C5A059', '#3B7A57', '#8B1D24'],
      });
    } else {
      showToast('Plant Watered', `Watered ${cultivar.name}! Progress: Day ${newWateredDays}/${DAYS_TO_HARVEST}.`, 'success');
    }

    return true;
  };

  // Water all unwatered plants at once if enough pails
  const waterAllPlots = () => {
    const unwateredPlots = state.plots.filter(
      (p) => p.isUnlocked && p.crop && !p.crop.wateredToday && !p.crop.isReadyForHarvest
    );

    if (unwateredPlots.length === 0) {
      showToast('All Plants Watered', 'All your active crops have already been watered today.', 'info');
      return;
    }

    if (state.waterPails < unwateredPlots.length) {
      showToast(
        'Insufficient Water',
        `You have ${state.waterPails} pails, but need ${unwateredPlots.length} to water all plants.`,
        'warning'
      );
      return;
    }

    let readyCount = 0;
    setState((prev) => {
      const updatedPlots = prev.plots.map((p) => {
        if (p.isUnlocked && p.crop && !p.crop.wateredToday && !p.crop.isReadyForHarvest) {
          const nextDays = p.crop.totalWateredDays + 1;
          const isReady = nextDays >= DAYS_TO_HARVEST;
          if (isReady) readyCount++;
          return {
            ...p,
            crop: {
              ...p.crop,
              wateredToday: true,
              totalWateredDays: nextDays,
              currentDay: Math.min(nextDays, DAYS_TO_HARVEST),
              isReadyForHarvest: isReady,
            },
          };
        }
        return p;
      });

      const updatedQuests = prev.quests.map((q) =>
        q.type === 'daily_water' ? { ...q, completed: true } : q
      );

      return {
        ...prev,
        waterPails: prev.waterPails - unwateredPlots.length,
        plots: updatedPlots,
        quests: updatedQuests,
      };
    });

    showToast(
      'Nurturing Complete',
      `Watered ${unwateredPlots.length} tea plants using ${unwateredPlots.length} pails!`,
      readyCount > 0 ? 'harvest' : 'success'
    );
  };

  // Buy extra water pails with points (1 pail = 50 pts)
  const buyWaterPails = (quantity: number): boolean => {
    const totalCost = quantity * WATER_PAIL_POINT_COST;
    if (state.points < totalCost) {
      showToast(
        'Insufficient Points',
        `Need ${totalCost} points for ${quantity} water pail(s). You have ${state.points} points.`,
        'warning'
      );
      return false;
    }

    setState((prev) => ({
      ...prev,
      points: prev.points - totalCost,
      waterPails: prev.waterPails + quantity,
    }));

    showToast(
      'Water Exchanged',
      `Exchanged ${totalCost} points for ${quantity} Pail(s) of Pure Mountain Spring Water!`,
      'success'
    );
    return true;
  };

  // Plant a seed into an empty unlocked plot
  const plantSeed = (plotId: number, seedId: string): boolean => {
    const plot = state.plots.find((p) => p.id === plotId);
    if (!plot || !plot.isUnlocked) {
      showToast('Plot Locked', 'Unlock this plot first with points.', 'warning');
      return false;
    }
    if (plot.crop) {
      showToast('Plot Occupied', 'A tea plant is already growing here.', 'warning');
      return false;
    }

    const seedIndex = state.inventory.seeds.findIndex((s) => s.id === seedId);
    if (seedIndex === -1) {
      showToast('Seed Missing', 'Selected seed not found in storage.', 'warning');
      return false;
    }

    const seedToPlant = state.inventory.seeds[seedIndex];
    const cultivar = CULTIVARS[seedToPlant.cultivarId];

    const newCrop: PlantedCrop = {
      id: `crop_${Date.now()}_${Math.random()}`,
      cultivarId: seedToPlant.cultivarId,
      plantedAtDay: state.currentDaySimulation,
      currentDay: 0,
      wateredToday: false,
      totalWateredDays: 0,
      lastWateredDate: '',
      isReadyForHarvest: false,
    };

    setState((prev) => {
      const remainingSeeds = prev.inventory.seeds.filter((s) => s.id !== seedId);
      const updatedPlots = prev.plots.map((p) => {
        if (p.id === plotId) {
          return { ...p, crop: newCrop };
        }
        return p;
      });

      return {
        ...prev,
        plots: updatedPlots,
        inventory: {
          ...prev.inventory,
          seeds: remainingSeeds,
        },
      };
    });

    showToast(
      'Seed Planted 🌱',
      `Planted ${cultivar.name} in Plot #${plotId}. Water it consistently for 15 days to harvest!`,
      'success'
    );
    return true;
  };

  // Unlock an empty plot with points
  const unlockPlot = (plotId: number): boolean => {
    const plot = state.plots.find((p) => p.id === plotId);
    if (!plot || plot.isUnlocked) return false;

    if (state.points < plot.unlockCostPoints) {
      showToast(
        'Need More Points',
        `Unlocking Plot #${plotId} requires ${plot.unlockCostPoints} points. You have ${state.points} points.`,
        'warning'
      );
      return false;
    }

    setState((prev) => ({
      ...prev,
      points: prev.points - plot.unlockCostPoints,
      plots: prev.plots.map((p) =>
        p.id === plotId ? { ...p, isUnlocked: true } : p
      ),
    }));

    showToast(
      'Plot Unlocked! 🏞️',
      `Expanded tea garden with Plot #${plotId}! You can now sow more tea seeds.`,
      'success'
    );
    return true;
  };

  // Collect a seed from navigation field (max 10 seeds capacity)
  const collectSeedFromField = (cultivarId?: string): { success: boolean; seed?: SeedItem; reason?: string } => {
    if (state.inventory.seeds.length >= SEED_MAX_CAPACITY) {
      showToast(
        'Storage Facility Full',
        `Your seed storage pouch has reached max capacity (${SEED_MAX_CAPACITY}/10). Plant existing seeds in garden plots before collecting more!`,
        'warning'
      );
      return { success: false, reason: 'Storage capacity full (10/10)' };
    }

    // Determine random cultivar if not provided
    let targetCultivarId = cultivarId;
    if (!targetCultivarId) {
      const rand = Math.random();
      if (rand < 0.35) targetCultivarId = 'jasmine_snow';
      else if (rand < 0.60) targetCultivarId = 'tie_guan_yin';
      else if (rand < 0.78) targetCultivarId = 'yunnan_dianhong';
      else if (rand < 0.90) targetCultivarId = 'white_peony';
      else if (rand < 0.97) targetCultivarId = 'camellia_mountain';
      else targetCultivarId = 'royal_da_hong_pao';
    }

    const newSeed: SeedItem = {
      id: `seed_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      cultivarId: targetCultivarId,
      collectedAt: Date.now(),
    };

    const cultivar = CULTIVARS[targetCultivarId];

    setState((prev) => {
      const updatedQuests = prev.quests.map((q) =>
        q.type === 'forage_seed' ? { ...q, completed: true } : q
      );

      return {
        ...prev,
        inventory: {
          ...prev.inventory,
          seeds: [...prev.inventory.seeds, newSeed],
        },
        quests: updatedQuests,
      };
    });

    showToast(
      'Seed Collected! 🌰',
      `Found wild ${cultivar.name} seed! (${state.inventory.seeds.length + 1}/${SEED_MAX_CAPACITY} in storage)`,
      'success'
    );

    return { success: true, seed: newSeed };
  };

  // Harvest a matured 15-day plant
  const harvestPlot = (plotId: number): { success: boolean; yieldCount: number; cultivarName: string } | null => {
    const plot = state.plots.find((p) => p.id === plotId);
    if (!plot || !plot.crop) return null;

    if (plot.crop.totalWateredDays < DAYS_TO_HARVEST) {
      showToast(
        'Still Growing',
        `Needs ${DAYS_TO_HARVEST - plot.crop.totalWateredDays} more day(s) of watering before harvest.`,
        'warning'
      );
      return null;
    }

    const cultivar = CULTIVARS[plot.crop.cultivarId];
    // Calculate random yield in range
    const yieldCount = Math.floor(
      Math.random() * (cultivar.maxYield - cultivar.minYield + 1) + cultivar.minYield
    );

    setState((prev) => {
      const currentLeaves = prev.inventory.leafCounts[plot.crop!.cultivarId] || 0;
      const updatedPlots = prev.plots.map((p) => {
        if (p.id === plotId) {
          return { ...p, crop: null }; // Free up plot for replanting
        }
        return p;
      });

      const updatedQuests = prev.quests.map((q) =>
        q.type === 'harvest_plant' ? { ...q, completed: true } : q
      );

      return {
        ...prev,
        plots: updatedPlots,
        inventory: {
          ...prev.inventory,
          leafCounts: {
            ...prev.inventory.leafCounts,
            [plot.crop!.cultivarId]: currentLeaves + yieldCount,
          },
        },
        totalHarvestsCount: prev.totalHarvestsCount + 1,
        totalLeavesGathered: prev.totalLeavesGathered + yieldCount,
        quests: updatedQuests,
      };
    });

    confetti({
      particleCount: 120,
      spread: 70,
      origin: { y: 0.5 },
      colors: ['#4F7942', '#C5A059', '#1A2B48', '#8B1D24'],
    });

    showToast(
      'Imperial Harvest Complete! 🍃',
      `Harvested ${yieldCount} fresh leaves of ${cultivar.chineseName} (${cultivar.name})! Stored in your warehouse.`,
      'harvest'
    );

    return { success: true, yieldCount, cultivarName: cultivar.name };
  };

  // Exchange tea leaves for points
  const exchangeLeavesForPoints = (cultivarId: string, count: number): boolean => {
    const currentLeaves = state.inventory.leafCounts[cultivarId] || 0;
    if (count <= 0 || currentLeaves < count) {
      showToast('Insufficient Leaves', 'You do not have enough tea leaves of this type.', 'warning');
      return false;
    }

    const cultivar = CULTIVARS[cultivarId];
    const pointsGained = count * cultivar.pointValuePerLeaf;

    setState((prev) => {
      const updatedQuests = prev.quests.map((q) =>
        q.type === 'exchange_leaves' ? { ...q, completed: true } : q
      );

      return {
        ...prev,
        points: prev.points + pointsGained,
        totalPointsEarned: prev.totalPointsEarned + pointsGained,
        inventory: {
          ...prev.inventory,
          leafCounts: {
            ...prev.inventory.leafCounts,
            [cultivarId]: currentLeaves - count,
          },
        },
        quests: updatedQuests,
      };
    });

    showToast(
      'Tea Leaves Exchanged! 💰',
      `Exchanged ${count} ${cultivar.name} leaves for +${pointsGained} Chagee Reward Points!`,
      'success'
    );
    return true;
  };

  // Exchange all leaves across all varieties
  const exchangeAllLeavesForPoints = (): number => {
    let totalPoints = 0;
    let totalLeaves = 0;

    const newCounts: Record<string, number> = {};
    Object.entries(state.inventory.leafCounts).forEach(([cultivarId, count]) => {
      const cultivar = CULTIVARS[cultivarId];
      const countNum = Number(count) || 0;
      if (cultivar && countNum > 0) {
        totalPoints += countNum * cultivar.pointValuePerLeaf;
        totalLeaves += countNum;
      }
      newCounts[cultivarId] = 0;
    });

    if (totalLeaves === 0) {
      showToast('Warehouse Empty', 'You have no harvested tea leaves to exchange right now.', 'info');
      return 0;
    }

    setState((prev) => {
      const updatedQuests = prev.quests.map((q) =>
        q.type === 'exchange_leaves' ? { ...q, completed: true } : q
      );

      return {
        ...prev,
        points: prev.points + totalPoints,
        totalPointsEarned: prev.totalPointsEarned + totalPoints,
        inventory: {
          ...prev.inventory,
          leafCounts: newCounts,
        },
        quests: updatedQuests,
      };
    });

    showToast(
      'Batch Exchange Complete! 💰',
      `Sold ${totalLeaves} tea leaves for +${totalPoints} Chagee Points!`,
      'success'
    );
    return totalPoints;
  };

  // Redeem voucher
  const redeemVoucher = (template: VoucherTemplate): boolean => {
    if (state.points < template.pointsCost) {
      showToast(
        'Insufficient Points',
        `Need ${template.pointsCost} points to redeem ${template.title}. You have ${state.points} pts.`,
        'warning'
      );
      return false;
    }

    const newVoucher: RedeemedVoucher = {
      id: `vouch_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      templateId: template.id,
      code: `CHG-${Math.random().toString(36).substring(2, 6).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`,
      title: template.title,
      chineseTitle: template.chineseTitle,
      category: template.category,
      redeemedAt: Date.now(),
      expiresAt: Date.now() + 90 * 24 * 3600 * 1000,
      isUsed: false,
      qrValue: `CHAGEE_VOUCHER_${template.id}_${Date.now()}`,
    };

    setState((prev) => ({
      ...prev,
      points: prev.points - template.pointsCost,
      redeemedVouchers: [newVoucher, ...prev.redeemedVouchers],
    }));

    confetti({
      particleCount: 90,
      spread: 60,
      origin: { y: 0.6 },
      colors: ['#C5A059', '#1A2B48', '#8B1D24'],
    });

    showToast(
      'Voucher Redeemed! 🎟️',
      `Successfully redeemed ${template.title}! Added to your Member Wallet.`,
      'success'
    );
    return true;
  };

  // Mark voucher as used at store
  const useVoucher = (voucherId: string): boolean => {
    setState((prev) => ({
      ...prev,
      redeemedVouchers: prev.redeemedVouchers.map((v) =>
        v.id === voucherId ? { ...v, isUsed: true } : v
      ),
    }));
    showToast('Voucher Applied', 'Voucher barcode scanned & applied successfully!', 'info');
    return true;
  };

  // Advance to next day (daily reset simulation)
  const advanceNextDay = () => {
    setState((prev) => {
      const nextDay = prev.currentDaySimulation + 1;
      // Reset wateredToday flag on all planted crops so they can be watered again
      const resetPlots = prev.plots.map((p) => {
        if (p.crop) {
          return {
            ...p,
            crop: {
              ...p.crop,
              wateredToday: false,
            },
          };
        }
        return p;
      });

      // Daily water pail: gives 1 free pail every day
      return {
        ...prev,
        currentDaySimulation: nextDay,
        waterPails: prev.waterPails + 1, // +1 free pail daily
        plots: resetPlots,
      };
    });

    showToast(
      '🌅 Day Advanced (Day ' + (state.currentDaySimulation + 1) + ')',
      'New morning mist arrives! Received +1 Free Daily Water Pail. All plants are thirsty and ready to be watered!',
      'info'
    );
  };

  // Claim quest reward
  const claimQuest = (questId: string) => {
    const quest = state.quests.find((q) => q.id === questId);
    if (!quest || !quest.completed || quest.claimed) return;

    setState((prev) => ({
      ...prev,
      points: prev.points + quest.rewardPoints,
      waterPails: prev.waterPails + quest.rewardWater,
      quests: prev.quests.map((q) =>
        q.id === questId ? { ...q, claimed: true } : q
      ),
    }));

    showToast(
      'Quest Claimed! ⭐',
      `Received +${quest.rewardPoints} Points & +${quest.rewardWater} Water Pail!`,
      'success'
    );
  };

  const resetGame = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState(INITIAL_STATE);
    showToast('Restarted', 'Tea plantation progress reset to default state.', 'info');
  };

  return (
    <GameContext.Provider
      value={{
        state,
        notifications,
        dismissNotification,
        showToast,
        waterPlot,
        waterAllPlots,
        buyWaterPails,
        plantSeed,
        unlockPlot,
        collectSeedFromField,
        harvestPlot,
        exchangeLeavesForPoints,
        exchangeAllLeavesForPoints,
        redeemVoucher,
        useVoucher,
        advanceNextDay,
        claimQuest,
        resetGame,
      }}
    >
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
};
