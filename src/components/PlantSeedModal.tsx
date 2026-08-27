import React from 'react';
import { useGame } from '../context/GameContext';
import { CULTIVARS, SEED_MAX_CAPACITY } from '../data/cultivars';
import { X, Sprout, Sparkles, ChevronRight, Compass } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface PlantSeedModalProps {
  isOpen: boolean;
  plotId: number | null;
  onClose: () => void;
  onNavigateToField: () => void;
}

export const PlantSeedModal: React.FC<PlantSeedModalProps> = ({
  isOpen,
  plotId,
  onClose,
  onNavigateToField,
}) => {
  const { state, plantSeed } = useGame();

  if (!isOpen || plotId === null) return null;

  const seeds = state.inventory.seeds;

  const handleSelectSeed = (seedId: string) => {
    const success = plantSeed(plotId, seedId);
    if (success) {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          className="bg-[#F7F3EE] rounded-2xl border border-[#E5E1DA] shadow-2xl max-w-lg w-full overflow-hidden text-[#1A2B48]"
        >
          {/* Header */}
          <div className="bg-[#1A2B48] text-white px-6 py-4 flex items-center justify-between border-b border-[#C5A059]/40">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#C5A059]/20 border border-[#C5A059] flex items-center justify-center text-[#C5A059]">
                <Sprout className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-base text-[#F7F3EE]">
                  Plant Tea Seed · 播种茶苗
                </h3>
                <p className="text-[11px] text-[#C5A059]">Plot #{plotId} · Requires 15 days of watering</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1 rounded-full text-white/70 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="p-6 max-h-[65vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4 bg-white p-3 rounded-xl border border-[#E5E1DA]">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#1A2B48]">
                <span>Storage Pouch:</span>
                <span className="bg-[#E8F3E9] text-[#2E6F40] px-2 py-0.5 rounded-full font-bold">
                  {seeds.length}/{SEED_MAX_CAPACITY} Seeds
                </span>
              </div>
              <button
                onClick={() => {
                  onClose();
                  onNavigateToField();
                }}
                className="text-xs text-[#C5A059] font-bold hover:underline flex items-center gap-1"
              >
                <Compass className="w-3.5 h-3.5" />
                Find More in Field
              </button>
            </div>

            {seeds.length === 0 ? (
              <div className="text-center py-8 px-4 bg-white rounded-xl border border-[#E5E1DA]">
                <div className="w-16 h-16 mx-auto bg-[#FDFBF7] border border-[#C5A059]/30 rounded-full flex items-center justify-center text-3xl mb-3">
                  🌰
                </div>
                <h4 className="font-serif font-bold text-[#1A2B48] text-sm mb-1">
                  No Seeds in Storage Pouch
                </h4>
                <p className="text-xs text-[#6B7280] max-w-xs mx-auto mb-4">
                  Venture into the plantation fields to forage wild tea seeds. You can collect up to 10 seeds at a time.
                </p>
                <button
                  onClick={() => {
                    onClose();
                    onNavigateToField();
                  }}
                  className="inline-flex items-center gap-2 bg-[#1A2B48] text-[#F7F3EE] px-5 py-2 rounded-full text-xs font-bold shadow-md hover:bg-[#121E33] transition-all"
                >
                  <Compass className="w-4 h-4 text-[#C5A059]" />
                  Navigate Plantation to Forage
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                <p className="text-xs font-semibold text-[#6B7280]">
                  Select a tea cultivar seed to plant in Plot #{plotId}:
                </p>
                {seeds.map((seed) => {
                  const cultivar = CULTIVARS[seed.cultivarId];
                  if (!cultivar) return null;

                  return (
                    <div
                      key={seed.id}
                      onClick={() => handleSelectSeed(seed.id)}
                      className="bg-white hover:bg-[#FDFBF7] border border-[#E5E1DA] hover:border-[#C5A059] rounded-xl p-3.5 flex items-center justify-between gap-3 cursor-pointer transition-all shadow-2xs hover:shadow-md group w-full"
                    >
                      <div className="flex items-start sm:items-center gap-3 flex-1 min-w-0">
                        <div
                          className="w-11 h-11 rounded-xl flex items-center justify-center text-xl shrink-0 border"
                          style={{
                            backgroundColor: cultivar.accentColor,
                            borderColor: cultivar.color + '40',
                          }}
                        >
                          🌱
                        </div>
                        <div className="flex-1 min-w-0 space-y-0.5">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="font-bold text-sm text-[#1A2B48] group-hover:text-[#8B1D24] transition-colors leading-tight">
                              {cultivar.name}
                            </span>
                            <span
                              className="text-[9px] font-black uppercase px-1.5 py-0.2 rounded-full whitespace-nowrap"
                              style={{
                                backgroundColor: cultivar.accentColor,
                                color: cultivar.color,
                              }}
                            >
                              {cultivar.rarity}
                            </span>
                          </div>
                          <p className="text-[11px] text-[#6B7280] leading-snug">
                            <span className="font-serif font-semibold text-[#8B1D24]">{cultivar.chineseName}</span> · Yields {cultivar.minYield}-{cultivar.maxYield} leaves ({cultivar.pointValuePerLeaf} pts/leaf)
                          </p>
                          <p className="text-[10px] text-[#C5A059] font-medium leading-tight">
                            {cultivar.signatureDrink}
                          </p>
                        </div>
                      </div>

                      <button className="bg-[#C5A059] group-hover:bg-[#B38F46] text-white text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1 shrink-0 shadow-xs ml-1 cursor-pointer">
                        <span>Plant</span>
                        <ChevronRight className="w-3.5 h-3.5 shrink-0" />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="bg-white px-6 py-3 border-t border-[#E5E1DA] flex items-center justify-between text-[11px] text-[#6B7280]">
            <span className="flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
              Requires 15 daily watering sessions
            </span>
            <button
              onClick={onClose}
              className="text-[#1A2B48] font-bold hover:underline"
            >
              Cancel
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
