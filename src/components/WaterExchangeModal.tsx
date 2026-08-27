import React, { useState } from 'react';
import { useGame } from '../context/GameContext';
import { WATER_PAIL_POINT_COST } from '../data/cultivars';
import { X, Droplet, Coins, Plus, Minus, Sparkles, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface WaterExchangeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const WaterExchangeModal: React.FC<WaterExchangeModalProps> = ({
  isOpen,
  onClose,
}) => {
  const { state, buyWaterPails, showToast } = useGame();
  const [quantity, setQuantity] = useState<number>(1);

  if (!isOpen) return null;

  const totalCost = quantity * WATER_PAIL_POINT_COST;
  const canAfford = state.points >= totalCost;

  const handleBuy = () => {
    const success = buyWaterPails(quantity);
    if (success) {
      onClose();
    }
  };

  const handleQuickSelect = (qty: number) => {
    setQuantity(qty);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          className="bg-[#F7F3EE] rounded-2xl border border-[#E5E1DA] shadow-2xl max-w-md w-full overflow-hidden text-[#1A2B48]"
        >
          {/* Header */}
          <div className="bg-[#1A2B48] text-white px-6 py-4 flex items-center justify-between border-b border-[#C5A059]/40">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-blue-500/20 border border-blue-400 flex items-center justify-center text-blue-300">
                <Droplet className="w-4 h-4 fill-blue-400" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-base text-[#F7F3EE]">
                  Pure Mountain Spring Water · 山泉水源
                </h3>
                <p className="text-[11px] text-[#C5A059]">Exchange points for extra water pails</p>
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
          <div className="p-6 space-y-5">
            {/* Daily free water reminder */}
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <div className="text-xs text-emerald-900">
                <span className="font-bold">Daily Free Ration:</span> You receive{' '}
                <span className="font-bold text-emerald-700">1 Free Water Pail</span> every single day at sunrise. Exchange points below if you need extra water today!
              </div>
            </div>

            {/* Current Balance */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white p-3 rounded-xl border border-[#E5E1DA]">
                <span className="text-[11px] text-[#6B7280] block">Your Water Balance</span>
                <span className="text-lg font-bold text-[#1A2B48] flex items-center gap-1.5 mt-0.5">
                  <Droplet className="w-4 h-4 text-blue-500 fill-blue-500" />
                  {state.waterPails} Pail{state.waterPails === 1 ? '' : 's'}
                </span>
              </div>
              <div className="bg-white p-3 rounded-xl border border-[#E5E1DA]">
                <span className="text-[11px] text-[#6B7280] block">Your Points</span>
                <span className="text-lg font-bold text-[#C5A059] flex items-center gap-1.5 mt-0.5">
                  <Coins className="w-4 h-4 fill-[#C5A059]" />
                  {state.points.toLocaleString()} pts
                </span>
              </div>
            </div>

            {/* Quantity Selector */}
            <div className="bg-white p-4 rounded-xl border border-[#E5E1DA] space-y-3">
              <div className="flex items-center justify-between text-xs font-semibold text-[#1A2B48]">
                <span>Select Pails to Exchange:</span>
                <span className="text-[#6B7280]">50 pts / Pail</span>
              </div>

              <div className="flex items-center justify-center gap-4 py-2">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                  className="w-10 h-10 rounded-full border border-[#E5E1DA] hover:border-[#C5A059] disabled:opacity-30 flex items-center justify-center text-[#1A2B48] font-bold text-lg hover:bg-[#FDFBF7] transition-all cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <div className="w-20 text-center">
                  <span className="text-3xl font-black font-serif text-[#1A2B48]">
                    {quantity}
                  </span>
                  <span className="block text-[10px] text-[#6B7280] font-medium uppercase">
                    Pail{quantity > 1 ? 's' : ''}
                  </span>
                </div>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 rounded-full border border-[#E5E1DA] hover:border-[#C5A059] flex items-center justify-center text-[#1A2B48] font-bold text-lg hover:bg-[#FDFBF7] transition-all cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              {/* Quick bundle buttons */}
              <div className="grid grid-cols-4 gap-2 pt-2 border-t border-dashed border-[#E5E1DA]">
                {[1, 3, 5, 10].map((qty) => (
                  <button
                    key={qty}
                    onClick={() => handleQuickSelect(qty)}
                    className={`py-1.5 rounded-lg text-xs font-bold transition-all ${
                      quantity === qty
                        ? 'bg-[#1A2B48] text-[#C5A059] border border-[#C5A059]'
                        : 'bg-[#FDFBF7] border border-[#E5E1DA] text-[#1A2B48] hover:border-[#C5A059]'
                    }`}
                  >
                    +{qty} Pail{qty > 1 ? 's' : ''}
                  </button>
                ))}
              </div>
            </div>

            {/* Total summary */}
            <div className="flex items-center justify-between px-2 text-sm">
              <span className="font-bold text-[#1A2B48]">Total Exchange Cost:</span>
              <div className="text-right">
                <span className={`text-base font-black ${canAfford ? 'text-[#C5A059]' : 'text-red-600'}`}>
                  {totalCost.toLocaleString()} Points
                </span>
                {!canAfford && (
                  <span className="block text-[10px] text-red-500">
                    Need {(totalCost - state.points).toLocaleString()} more pts
                  </span>
                )}
              </div>
            </div>

            {/* Action button */}
            <button
              onClick={handleBuy}
              disabled={!canAfford}
              className="w-full py-3 bg-[#C5A059] hover:bg-[#B38F46] disabled:bg-gray-300 text-white font-bold rounded-xl shadow-lg hover:brightness-105 active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:cursor-not-allowed"
            >
              <Droplet className="w-4 h-4 fill-white" />
              <span>Confirm Exchange ({totalCost} pts)</span>
            </button>
          </div>

          {/* Footer */}
          <div className="bg-white px-6 py-3 border-t border-[#E5E1DA] text-center text-[11px] text-[#6B7280]">
            Water is essential for your 15-day tea plant cultivation cycle.
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
