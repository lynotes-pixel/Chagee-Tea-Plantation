import React, { useState } from 'react';
import { useGame } from '../context/GameContext';
import { ChageeLogo } from './ChageeLogo';
import { Droplet, Coins, Sprout, Sun, RefreshCw, HelpCircle, Plus, Award } from 'lucide-react';
import { SEED_MAX_CAPACITY } from '../data/cultivars';

interface HeaderBarProps {
  onOpenWaterModal: () => void;
  onOpenQuestsModal: () => void;
  onOpenGuideModal: () => void;
}

export const HeaderBar: React.FC<HeaderBarProps> = ({
  onOpenWaterModal,
  onOpenQuestsModal,
  onOpenGuideModal,
}) => {
  const { state, advanceNextDay, resetGame } = useGame();
  const [showConfirmReset, setShowConfirmReset] = useState(false);

  const completedQuestsCount = state.quests.filter((q) => q.completed && !q.claimed).length;
  const isSeedPouchFull = state.inventory.seeds.length >= SEED_MAX_CAPACITY;

  return (
    <header className="bg-white border-b border-[#E5E1DA] shadow-xs px-4 sm:px-6 py-2.5 sticky top-0 z-30 transition-colors">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        {/* Left: Brand Identity + Day Indicator */}
        <div className="flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3">
            <ChageeLogo size="md" variant="gold" />
            <div className="hidden sm:flex items-center bg-[#1A2B48] text-[#C5A059] text-xs font-bold px-3 py-1 rounded-full border border-[#C5A059]/40 shadow-xs gap-1.5">
              <Sun className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>Day {state.currentDaySimulation}</span>
            </div>
          </div>

          {/* Mobile Right: Day Pill + Next Day Quick Button */}
          <div className="flex sm:hidden items-center gap-2">
            <span className="bg-[#1A2B48] text-[#C5A059] text-[11px] font-bold px-2.5 py-1 rounded-full border border-[#C5A059]/40 flex items-center gap-1">
              <Sun className="w-3 h-3 text-[#C5A059]" />
              <span>D{state.currentDaySimulation}</span>
            </span>
            <button
              onClick={advanceNextDay}
              className="bg-[#C5A059] hover:bg-[#B38F46] active:scale-95 text-white px-2.5 py-1 rounded-full text-[11px] font-bold shadow-xs flex items-center gap-1 cursor-pointer"
            >
              <span>+1 Day (💧)</span>
            </button>
          </div>
        </div>

        {/* Right / Center: Unified Resource Bar & Utility Actions */}
        <div className="flex items-center justify-between lg:justify-end gap-2 sm:gap-3 flex-wrap">
          {/* Integrated Resource Trio (Water, Points, Seeds) */}
          <div className="flex items-center bg-[#FDFBF7] border border-[#E5E1DA] rounded-2xl p-1 shadow-2xs divide-x divide-[#E5E1DA]">
            {/* 1. Water Pail */}
            <button
              onClick={onOpenWaterModal}
              className="flex items-center gap-2 px-3 py-1.5 hover:bg-white rounded-xl transition-all cursor-pointer group"
              title="Click to exchange points for more water pails"
            >
              <div className="w-6 h-6 rounded-lg bg-blue-50 border border-blue-200/60 flex items-center justify-center text-blue-600 shrink-0">
                <Droplet className="w-3.5 h-3.5 fill-blue-500" />
              </div>
              <div className="flex flex-col text-left">
                <div className="flex items-center gap-1 leading-tight">
                  <span className="text-xs font-bold text-[#1A2B48]">
                    {state.waterPails} {state.waterPails === 1 ? 'Pail' : 'Pails'}
                  </span>
                  <Plus className="w-3 h-3 text-[#C5A059] opacity-70 group-hover:opacity-100" />
                </div>
                <span className="text-[9px] text-[#6B7280] leading-none">Spring Water</span>
              </div>
            </button>

            {/* 2. CHAGEE Points */}
            <div className="flex items-center gap-2 px-3 py-1.5">
              <div className="w-6 h-6 rounded-lg bg-amber-50 border border-amber-200/60 flex items-center justify-center text-[#C5A059] shrink-0">
                <Coins className="w-3.5 h-3.5 fill-[#C5A059]" />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-xs font-bold text-[#1A2B48] leading-tight">
                  {state.points.toLocaleString()}{' '}
                  <span className="text-[10px] text-[#C5A059] font-bold">pts</span>
                </span>
                <span className="text-[9px] text-[#6B7280] leading-none">Reward Pts</span>
              </div>
            </div>

            {/* 3. Seeds Capacity (Max 10) */}
            <div
              className={`flex items-center gap-2 px-3 py-1.5 rounded-xl transition-colors ${
                isSeedPouchFull ? 'bg-amber-50/70' : ''
              }`}
            >
              <div
                className={`w-6 h-6 rounded-lg border flex items-center justify-center shrink-0 ${
                  isSeedPouchFull
                    ? 'bg-amber-100 border-amber-300 text-amber-700'
                    : 'bg-emerald-50 border-emerald-200/60 text-emerald-600'
                }`}
              >
                <Sprout className="w-3.5 h-3.5" />
              </div>
              <div className="flex flex-col text-left">
                <div className="flex items-center gap-1 leading-tight">
                  <span
                    className={`text-xs font-bold ${
                      isSeedPouchFull ? 'text-amber-800' : 'text-[#1A2B48]'
                    }`}
                  >
                    {state.inventory.seeds.length}/{SEED_MAX_CAPACITY}
                  </span>
                  <span className="text-[10px] text-[#6B7280]">Seeds</span>
                </div>
                <span
                  className={`text-[9px] leading-none ${
                    isSeedPouchFull ? 'text-amber-700 font-bold' : 'text-[#6B7280]'
                  }`}
                >
                  {isSeedPouchFull ? 'Pouch Full' : 'Pouch'}
                </span>
              </div>
            </div>
          </div>

          {/* Action Group: Next Day + Quests + Guide + Reset */}
          <div className="flex items-center gap-1.5 shrink-0">
            {/* Desktop Next Day Simulation */}
            <button
              onClick={advanceNextDay}
              className="hidden sm:flex items-center gap-1.5 bg-[#1A2B48] hover:bg-[#121E33] active:scale-95 text-white px-3.5 py-2 rounded-xl text-xs font-bold shadow-xs transition-all cursor-pointer border border-[#C5A059]/40"
              title="Advance to next sunrise (+1 free water pail & plant growth step)"
            >
              <Sun className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>Next Day (+1 💧)</span>
            </button>

            {/* Quests Button */}
            <button
              onClick={onOpenQuestsModal}
              className="relative p-2 bg-[#FDFBF7] hover:bg-[#F7F3EE] border border-[#E5E1DA] hover:border-[#C5A059] text-[#1A2B48] rounded-xl transition-all cursor-pointer shadow-2xs"
              title="Daily Quests & Check-in"
            >
              <Award className="w-4 h-4 text-[#C5A059]" />
              {completedQuestsCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#8B1D24] text-white text-[9px] font-bold rounded-full flex items-center justify-center animate-pulse">
                  {completedQuestsCount}
                </span>
              )}
            </button>

            {/* Botanical Guide */}
            <button
              onClick={onOpenGuideModal}
              className="p-2 bg-[#FDFBF7] hover:bg-[#F7F3EE] border border-[#E5E1DA] hover:border-[#C5A059] text-[#6B7280] hover:text-[#1A2B48] rounded-xl transition-all cursor-pointer shadow-2xs"
              title="Botanical Compendium & Rules"
            >
              <HelpCircle className="w-4 h-4" />
            </button>

            {/* Reset / Restart helper */}
            {showConfirmReset ? (
              <div className="flex items-center gap-1 bg-red-50 border border-red-200 px-2 py-1.5 rounded-xl text-[11px]">
                <span className="text-red-700 font-bold text-[10px]">Reset?</span>
                <button
                  onClick={() => {
                    resetGame();
                    setShowConfirmReset(false);
                  }}
                  className="text-white bg-red-600 px-1.5 py-0.5 rounded font-bold hover:bg-red-700 text-[10px]"
                >
                  Yes
                </button>
                <button
                  onClick={() => setShowConfirmReset(false)}
                  className="text-gray-600 px-1 text-[10px] hover:underline"
                >
                  No
                </button>
              </div>
            ) : (
              <button
                onClick={() => setShowConfirmReset(true)}
                className="p-2 text-gray-400 hover:text-gray-600 rounded-xl transition-colors hover:bg-gray-100"
                title="Reset game state"
              >
                <RefreshCw className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
