import React from 'react';
import { useGame } from '../context/GameContext';
import { X, Calendar, Droplet, Sparkles, Check, Gift, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface DailyCheckInModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenWaterModal: () => void;
}

export const DailyCheckInModal: React.FC<DailyCheckInModalProps> = ({
  isOpen,
  onClose,
  onOpenWaterModal,
}) => {
  const { state, advanceNextDay, claimQuest } = useGame();

  if (!isOpen) return null;

  const currentDay = state.currentDaySimulation;

  const handleClaimAndAdvance = () => {
    advanceNextDay();
  };

  const streakDays = [
    { day: 1, reward: '+1 Water Pail', points: '+20 pts', icon: '💧' },
    { day: 2, reward: '+1 Water Pail', points: '+30 pts', icon: '💧' },
    { day: 3, reward: '+1 Water Pail', points: '+40 pts', icon: '💧' },
    { day: 4, reward: '+2 Water Pails', points: '+50 pts', icon: '🪣' },
    { day: 5, reward: '+1 Water Pail', points: '+60 pts', icon: '💧' },
    { day: 6, reward: '+2 Water Pails', points: '+80 pts', icon: '🪣' },
    { day: 7, reward: '+3 Pails + Tea Seed', points: '+150 pts', icon: '🎁' },
  ];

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
                <Calendar className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-base text-[#F7F3EE]">
                  Daily Plantation Login & Quests · 每日签到
                </h3>
                <p className="text-[11px] text-[#C5A059]">
                  Day {currentDay} of your Tea Master Cultivation Journey
                </p>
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
          <div className="p-6 space-y-5 max-h-[70vh] overflow-y-auto">
            {/* 7-Day Streak Calendar Grid */}
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-xs font-bold text-[#1A2B48] uppercase tracking-wider">
                  Weekly Login Milestone
                </span>
                <span className="text-[11px] font-bold text-[#C5A059] bg-[#FDFBF7] px-2.5 py-0.5 rounded-full border border-[#C5A059]/30">
                  Day {((currentDay - 1) % 7) + 1} Active
                </span>
              </div>

              <div className="grid grid-cols-7 gap-1.5">
                {streakDays.map((item, idx) => {
                  const dayNum = idx + 1;
                  const activeStreakDay = ((currentDay - 1) % 7) + 1;
                  const isPast = dayNum < activeStreakDay;
                  const isToday = dayNum === activeStreakDay;

                  return (
                    <div
                      key={dayNum}
                      className={`rounded-xl p-2 flex flex-col items-center justify-between text-center border transition-all ${
                        isToday
                          ? 'bg-[#1A2B48] text-white border-[#C5A059] shadow-md ring-2 ring-[#C5A059]/30'
                          : isPast
                          ? 'bg-[#E8F3E9] text-[#2E6F40] border-[#2E6F40]/30'
                          : 'bg-white text-[#6B7280] border-[#E5E1DA]'
                      }`}
                    >
                      <span className="text-[9px] font-bold uppercase">
                        {isPast ? 'Done' : `D${dayNum}`}
                      </span>
                      <span className="text-lg my-0.5">{isPast ? '✓' : item.icon}</span>
                      <span
                        className={`text-[8px] font-bold leading-tight truncate w-full ${
                          isToday ? 'text-[#C5A059]' : ''
                        }`}
                      >
                        {item.points}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Daily Morning Dew simulation trigger */}
            <div className="bg-[#FDFBF7] p-4 rounded-xl border border-[#C5A059]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-sm font-bold text-[#1A2B48]">
                    🌅 Advance to Next Day (Sunrise Simulation)
                  </span>
                </div>
                <p className="text-[11px] text-[#6B7280] mt-0.5">
                  Simulate sunrise: resets thirsty tea plants and delivers +1 Free Daily Water Pail.
                </p>
              </div>

              <button
                onClick={handleClaimAndAdvance}
                className="px-4 py-2 bg-[#1A2B48] hover:bg-[#121E33] text-[#C5A059] hover:text-white border border-[#C5A059] rounded-xl text-xs font-bold shadow-xs transition-all active:scale-95 cursor-pointer whitespace-nowrap"
              >
                Advance Day ({currentDay + 1})
              </button>
            </div>

            {/* Daily Quests Checklist */}
            <div className="space-y-2.5">
              <span className="text-xs font-bold text-[#1A2B48] uppercase tracking-wider block">
                Daily Master Quests
              </span>

              {state.quests.map((quest) => (
                <div
                  key={quest.id}
                  className="bg-white p-3.5 rounded-xl border border-[#E5E1DA] flex items-center justify-between gap-3 shadow-2xs"
                >
                  <div className="flex items-start gap-2.5">
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 ${
                        quest.claimed
                          ? 'bg-gray-100 text-gray-400'
                          : quest.completed
                          ? 'bg-emerald-500 text-white'
                          : 'bg-[#FDFBF7] border border-[#C5A059] text-[#C5A059]'
                      }`}
                    >
                      {quest.claimed ? '✓' : quest.completed ? '!' : '•'}
                    </div>
                    <div>
                      <h4
                        className={`text-xs font-bold ${
                          quest.claimed ? 'text-gray-400 line-through' : 'text-[#1A2B48]'
                        }`}
                      >
                        {quest.title}
                      </h4>
                      <p className="text-[11px] text-[#6B7280]">{quest.description}</p>
                      <div className="flex items-center gap-2 mt-1 text-[10px] text-[#C5A059] font-bold">
                        <span>+{quest.rewardPoints} Points</span>
                        <span>•</span>
                        <span>+{quest.rewardWater} Water Pail</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    {quest.claimed ? (
                      <span className="text-[10px] font-bold text-gray-400 bg-gray-100 px-2.5 py-1 rounded-full">
                        Claimed
                      </span>
                    ) : quest.completed ? (
                      <button
                        onClick={() => claimQuest(quest.id)}
                        className="px-3 py-1 bg-[#C5A059] hover:bg-[#B38F46] text-white text-xs font-bold rounded-full shadow-xs active:scale-95 transition-all cursor-pointer animate-pulse"
                      >
                        Claim!
                      </button>
                    ) : (
                      <span className="text-[10px] font-medium text-gray-400 bg-gray-50 px-2 py-1 rounded-full border border-gray-200">
                        In Progress
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Footer */}
          <div className="bg-white px-6 py-3.5 border-t border-[#E5E1DA] flex items-center justify-between text-xs text-[#6B7280]">
            <span>Consistent watering leads to 15-day royal harvests.</span>
            <button
              onClick={onClose}
              className="text-[#1A2B48] font-bold hover:underline"
            >
              Done
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
