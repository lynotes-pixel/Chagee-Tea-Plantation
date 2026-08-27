import React, { useState, useEffect } from 'react';
import { useGame } from '../context/GameContext';
import { CULTIVARS, CULTIVAR_LIST, SEED_MAX_CAPACITY } from '../data/cultivars';
import { Compass, Sprout, Sparkles, Wind, Eye, RefreshCw, Layers, ChevronRight, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface WildSeedNode {
  id: string;
  cultivarId: string;
  x: number; // percentage 10 - 85
  y: number; // percentage 15 - 80
  glowColor: string;
  found: boolean;
  spawnTime: number;
}

export const PlantationFieldExplorer: React.FC<{ onNavigateToGarden: () => void }> = ({
  onNavigateToGarden,
}) => {
  const { state, collectSeedFromField, showToast } = useGame();
  const [activeZone, setActiveZone] = useState<'misty_valley' | 'ancient_wuyi' | 'guangxi_jasmine'>('misty_valley');
  const [wildSeeds, setWildSeeds] = useState<WildSeedNode[]>([]);
  const [forageSearchActive, setForageSearchActive] = useState<boolean>(false);
  const [forageMessage, setForageMessage] = useState<string | null>(null);

  // Generate interactive wild seed nodes across the plantation field canvas
  const spawnSeedsForZone = (zoneKey: string) => {
    const seedNodes: WildSeedNode[] = [];
    const count = 6;

    for (let i = 0; i < count; i++) {
      let pool = CULTIVAR_LIST;
      if (zoneKey === 'guangxi_jasmine') {
        pool = CULTIVAR_LIST.filter((c) => c.id === 'jasmine_snow' || c.id === 'white_peony');
      } else if (zoneKey === 'ancient_wuyi') {
        pool = CULTIVAR_LIST.filter((c) => c.id === 'royal_da_hong_pao' || c.id === 'camellia_mountain' || c.id === 'tie_guan_yin');
      }

      const randomCultivar = pool[Math.floor(Math.random() * pool.length)] || CULTIVARS.jasmine_snow;
      seedNodes.push({
        id: `node_${Date.now()}_${i}_${Math.random()}`,
        cultivarId: randomCultivar.id,
        x: 12 + Math.floor(Math.random() * 76),
        y: 18 + Math.floor(Math.random() * 64),
        glowColor: randomCultivar.color,
        found: false,
        spawnTime: Date.now(),
      });
    }

    setWildSeeds(seedNodes);
  };

  useEffect(() => {
    spawnSeedsForZone(activeZone);
  }, [activeZone]);

  const handlePickSeedNode = (node: WildSeedNode) => {
    if (node.found) return;

    const result = collectSeedFromField(node.cultivarId);
    if (result.success) {
      setWildSeeds((prev) =>
        prev.map((n) => (n.id === node.id ? { ...n, found: true } : n))
      );
      // Auto replenish endless seeds after picking
      setTimeout(() => {
        setWildSeeds((prev) => [
          ...prev.filter((n) => n.id !== node.id),
          {
            id: `respawn_${Date.now()}_${Math.random()}`,
            cultivarId: CULTIVAR_LIST[Math.floor(Math.random() * CULTIVAR_LIST.length)].id,
            x: 12 + Math.floor(Math.random() * 76),
            y: 18 + Math.floor(Math.random() * 64),
            glowColor: '#C5A059',
            found: false,
            spawnTime: Date.now(),
          },
        ]);
      }, 3000);
    }
  };

  const handleScoutArea = () => {
    if (state.inventory.seeds.length >= SEED_MAX_CAPACITY) {
      showToast('Storage Full', 'You have reached the maximum 10 seeds storage limit.', 'warning');
      return;
    }

    setForageSearchActive(true);
    setForageMessage('Scouting the misty tea terraces with bamboo basket...');

    setTimeout(() => {
      setForageSearchActive(false);
      const result = collectSeedFromField();
      if (result.success && result.seed) {
        const cult = CULTIVARS[result.seed.cultivarId];
        setForageMessage(`Found wild ${cult.name} (${cult.chineseName})!`);
      } else {
        setForageMessage(null);
      }
    }, 900);
  };

  const isPouchFull = state.inventory.seeds.length >= SEED_MAX_CAPACITY;

  return (
    <div className="flex flex-col gap-6">
      {/* Exploration Header */}
      <div className="bg-white rounded-2xl p-5 border border-[#E5E1DA] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-[#1A2B48] flex items-center justify-center text-[#C5A059]">
              <Compass className="w-4 h-4" />
            </div>
            <h2 className="text-xl font-bold font-serif text-[#1A2B48]">
              Plantation Field Explorer · 寻茶问道
            </h2>
          </div>
          <p className="text-xs text-[#6B7280] mt-1">
            Navigate endless wild tea hills to discover rare seeds. Store up to 10 seeds in your pouch at a time.
          </p>
        </div>

        {/* Storage status pill */}
        <div className="flex items-center gap-3">
          <div className="bg-[#FDFBF7] border border-[#C5A059]/40 px-4 py-2 rounded-xl text-xs flex items-center gap-2.5">
            <Sprout className="w-4 h-4 text-emerald-600" />
            <div>
              <span className="font-bold text-[#1A2B48] block leading-tight">
                {state.inventory.seeds.length}/{SEED_MAX_CAPACITY} Seeds in Storage
              </span>
              <span className="text-[10px] text-[#6B7280]">
                {isPouchFull ? 'Pouch at max capacity' : `${SEED_MAX_CAPACITY - state.inventory.seeds.length} slots free`}
              </span>
            </div>
          </div>

          <button
            onClick={onNavigateToGarden}
            className="bg-[#1A2B48] hover:bg-[#121E33] text-[#C5A059] border border-[#C5A059] px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-xs flex items-center gap-1 cursor-pointer"
          >
            <span>Back to Garden</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Field Zone Selector Tabs */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setActiveZone('misty_valley')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
            activeZone === 'misty_valley'
              ? 'bg-[#1A2B48] text-white shadow-md border border-[#C5A059]'
              : 'bg-white text-[#1A2B48] border border-[#E5E1DA] hover:bg-[#FDFBF7]'
          }`}
        >
          <span>⛰️ Yunnan Menghai Mountain (雲南勐海)</span>
        </button>
        <button
          onClick={() => setActiveZone('ancient_wuyi')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
            activeZone === 'ancient_wuyi'
              ? 'bg-[#1A2B48] text-white shadow-md border border-[#C5A059]'
              : 'bg-white text-[#1A2B48] border border-[#E5E1DA] hover:bg-[#FDFBF7]'
          }`}
        >
          <span>🏯 Wuyi Cliff Terraces (武夷岩茶)</span>
        </button>
        <button
          onClick={() => setActiveZone('guangxi_jasmine')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
            activeZone === 'guangxi_jasmine'
              ? 'bg-[#1A2B48] text-white shadow-md border border-[#C5A059]'
              : 'bg-white text-[#1A2B48] border border-[#E5E1DA] hover:bg-[#FDFBF7]'
          }`}
        >
          <span>🌸 Guangxi Jasmine Blossoms (橫州茉莉)</span>
        </button>
      </div>

      {/* Interactive Plantation Landscape Canvas */}
      <div className="relative h-[420px] w-full rounded-2xl overflow-hidden border border-[#E5E1DA] shadow-md select-none bg-radial from-[#2E6F40] via-[#1A3D2A] to-[#112419]">
        {/* Mountain layers and mist styling */}
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_#C5A059_0%,_transparent_70%)] pointer-events-none" />
        
        {/* Decorative Mountain Peaks & Chinese Terraces */}
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#0E1E14] to-transparent pointer-events-none" />
        <div className="absolute top-4 left-6 text-white/80 text-xs font-serif tracking-widest uppercase">
          ✦ Mist High-Altitude Plantation Zone · Endless Seed Foraging
        </div>

        {/* Dynamic Wild Seed Nodes on the canvas */}
        {wildSeeds.map((node) => {
          const cultivar = CULTIVARS[node.cultivarId];
          if (node.found) return null;

          return (
            <motion.div
              key={node.id}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: [1, 1.15, 1], opacity: 1 }}
              transition={{ repeat: Infinity, duration: 2.5 + Math.random() }}
              style={{ left: `${node.x}%`, top: `${node.y}%` }}
              onClick={() => handlePickSeedNode(node)}
              className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer z-10 group"
            >
              <div className="relative flex flex-col items-center">
                {/* Glow ring */}
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center border-2 border-white/80 shadow-lg transition-transform group-hover:scale-125 backdrop-blur-xs"
                  style={{
                    backgroundColor: cultivar.accentColor,
                    borderColor: '#C5A059',
                  }}
                >
                  <span className="text-xl">🌰</span>
                </div>
                {/* Tooltip on hover */}
                <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute -top-8 bg-[#1A2B48] text-[#C5A059] border border-[#C5A059]/40 text-[10px] font-bold px-2 py-0.5 rounded-md whitespace-nowrap shadow-lg pointer-events-none">
                  {cultivar.name} ({cultivar.chineseName})
                </div>
              </div>
            </motion.div>
          );
        })}

        {/* Ambient Floating Elements */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-1/4 left-1/3 text-white/30 text-xs font-serif animate-pulse flex items-center gap-1">
            <Wind className="w-4 h-4" /> Alpine Morning Mist
          </div>
          <div className="absolute bottom-12 right-16 text-[#C5A059]/60 text-xs font-serif flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" /> Wild Ancient Tea Buds
          </div>
        </div>

        {/* Overlay Action Bar at bottom of map */}
        <div className="absolute bottom-4 inset-x-4 bg-white/95 backdrop-blur-md p-3.5 rounded-xl border border-[#E5E1DA] flex flex-col sm:flex-row items-center justify-between gap-3 shadow-lg z-20">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-full bg-[#1A2B48] text-[#C5A059] flex items-center justify-center font-bold text-xs">
              ?
            </div>
            <div>
              <span className="text-xs font-bold text-[#1A2B48] block">
                Click glowing seed nodes above or press Quick Forage
              </span>
              <span className="text-[10px] text-[#6B7280]">
                Infinite seeds regenerate naturally across tea terraces.
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={() => spawnSeedsForZone(activeZone)}
              className="p-2 border border-[#E5E1DA] hover:bg-[#FDFBF7] rounded-lg text-[#1A2B48] transition-colors"
              title="Refresh tea field nodes"
            >
              <RefreshCw className="w-4 h-4" />
            </button>

            <button
              onClick={handleScoutArea}
              disabled={isPouchFull || forageSearchActive}
              className={`flex-1 sm:flex-none px-5 py-2 rounded-xl text-xs font-bold shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                isPouchFull
                  ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  : 'bg-[#C5A059] hover:bg-[#B38F46] text-white active:scale-95'
              }`}
            >
              <Sprout className="w-4 h-4" />
              <span>{forageSearchActive ? 'Scouting...' : isPouchFull ? 'Storage Full (10/10)' : 'Quick Forage Seed'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Forage search feedback notification */}
      {forageMessage && (
        <div className="bg-[#E8F3E9] border border-[#2E6F40]/30 text-[#2E6F40] p-3 rounded-xl text-xs font-bold flex items-center gap-2 animate-fadeIn">
          <Sparkles className="w-4 h-4 text-[#C5A059]" />
          <span>{forageMessage}</span>
        </div>
      )}

      {/* Storage Pouch Grid View */}
      <div className="bg-white rounded-2xl p-5 border border-[#E5E1DA] shadow-xs">
        <div className="flex flex-col gap-1.5 mb-4 border-b border-[#E5E1DA] pb-3">
          {/* Line 1: Header */}
          <h3 className="font-bold text-sm sm:text-base text-[#1A2B48] font-serif tracking-normal">
            Your Seed Storage Pouch (Storage Facility)
          </h3>

          {/* Line 2: Description text */}
          <p className="text-xs text-[#6B7280] leading-snug">
            Plant these in garden terrace plots to grow leaves
          </p>

          {/* Line 3: 10/10 Slots placed under description text */}
          <div className="pt-1">
            <span className="inline-flex items-center gap-1 text-[11px] bg-[#1A2B48] text-[#C5A059] font-bold px-2.5 py-0.5 rounded-full border border-[#C5A059]/40 shadow-2xs">
              <span>{state.inventory.seeds.length}/10 Slots</span>
            </span>
          </div>
        </div>

        {state.inventory.seeds.length === 0 ? (
          <div className="py-6 text-center text-xs text-[#6B7280]">
            Your storage pouch is currently empty. Click on the seed nodes in the map above to collect wild seeds!
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {state.inventory.seeds.map((seed, idx) => {
              const cultivar = CULTIVARS[seed.cultivarId];
              return (
                <div
                  key={seed.id}
                  className="bg-[#FDFBF7] border border-[#C5A059]/20 rounded-xl p-3 flex flex-col items-center text-center shadow-2xs hover:border-[#C5A059] transition-all"
                >
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-xl mb-1.5 border"
                    style={{
                      backgroundColor: cultivar?.accentColor || '#E8F3E9',
                      borderColor: (cultivar?.color || '#C5A059') + '40',
                    }}
                  >
                    🌰
                  </div>
                  <span className="text-xs font-bold text-[#1A2B48] truncate w-full">
                    {cultivar?.name}
                  </span>
                  <span className="text-[10px] text-[#6B7280]">
                    {cultivar?.chineseName}
                  </span>
                  <span
                    className="text-[9px] font-bold uppercase px-1.5 py-0.2 rounded-full mt-1"
                    style={{
                      backgroundColor: cultivar?.accentColor,
                      color: cultivar?.color,
                    }}
                  >
                    {cultivar?.rarity}
                  </span>
                </div>
              );
            })}

            {/* Empty slots placeholders up to 10 */}
            {Array.from({ length: Math.max(0, 10 - state.inventory.seeds.length) }).map((_, i) => (
              <div
                key={`empty_${i}`}
                className="border-2 border-dashed border-[#E5E1DA] rounded-xl p-3 flex flex-col items-center justify-center text-center opacity-40 min-h-[90px]"
              >
                <span className="text-xs text-[#6B7280] font-medium">Empty Slot</span>
                <span className="text-[9px] text-[#6B7280]">Forage to fill</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
