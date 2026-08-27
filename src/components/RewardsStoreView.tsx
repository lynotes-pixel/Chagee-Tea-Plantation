import React, { useState } from 'react';
import { useGame } from '../context/GameContext';
import { VOUCHER_TEMPLATES } from '../data/vouchers';
import { VoucherType, VoucherTemplate } from '../types';
import { Gift, Coins, Check, Sparkles, ShoppingBag, Ticket, ArrowRight, CheckCircle2, Tag, Percent, Coffee, Award } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface RewardsStoreViewProps {
  onOpenWallet: () => void;
}

export const RewardsStoreView: React.FC<RewardsStoreViewProps> = ({ onOpenWallet }) => {
  const { state, redeemVoucher } = useGame();
  const [selectedCategory, setSelectedCategory] = useState<VoucherType | 'all'>('all');
  const [confirmingVoucherId, setConfirmingVoucherId] = useState<string | null>(null);
  const [lastRedeemedTitle, setLastRedeemedTitle] = useState<string | null>(null);

  const filteredVouchers =
    selectedCategory === 'all'
      ? VOUCHER_TEMPLATES
      : VOUCHER_TEMPLATES.filter((v) => v.category === selectedCategory);

  const activeVoucherCount = state.redeemedVouchers.filter((v) => !v.isUsed).length;

  const handleRedeem = (template: VoucherTemplate) => {
    const success = redeemVoucher(template);
    if (success) {
      setConfirmingVoucherId(null);
      setLastRedeemedTitle(template.title);
      setTimeout(() => setLastRedeemedTitle(null), 4000);
    }
  };

  const getVoucherIcon = (category: VoucherType, title: string) => {
    if (title.includes('Gelato')) return '🍨';
    if (title.includes('Cake')) return '🍰';
    if (title.includes('Tumbler') || title.includes('保温杯')) return '🥤';
    if (category === 'discount') return '🏷️';
    if (category === 'cash') return '💵';
    if (category === 'drink') return '🫖';
    return '🎁';
  };

  return (
    <div className="space-y-6">
      {/* Top Header Card */}
      <div className="bg-white p-5 sm:p-6 rounded-2xl border border-[#E5E1DA] shadow-xs">
        <div className="flex flex-col gap-3">
          {/* Row 1: English Title */}
          <h2 className="text-xl sm:text-2xl font-bold font-serif text-[#1A2B48] leading-tight">
            CHAGEE Member Rewards Store
          </h2>

          {/* Row 2: Chinese Title */}
          <div className="text-sm font-serif font-bold text-[#8B1D24] -mt-1">
            霸王礼遇坊
          </div>

          {/* Row 3: Description */}
          <p className="text-xs sm:text-sm text-[#6B7280] leading-relaxed max-w-3xl">
            Exchange your tea harvest points for real in-store discount coupons, free signature drinks, and collectible merchandise.
          </p>

          {/* Row 4: My Member Wallet placed below description */}
          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              onClick={onOpenWallet}
              className="bg-[#1A2B48] hover:bg-[#121E33] active:scale-98 text-[#C5A059] border border-[#C5A059]/60 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 shadow-xs transition-all cursor-pointer"
            >
              <Ticket className="w-4 h-4 text-[#C5A059]" />
              <span>My Member Wallet</span>
              <span className="bg-[#C5A059] text-[#1A2B48] text-[11px] font-black px-2 py-0.5 rounded-full ml-1">
                {activeVoucherCount} Active
              </span>
            </button>

            <div className="flex items-center gap-2 text-xs text-[#6B7280] px-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059]" />
              <span>Points Balance:</span>
              <span className="font-bold text-[#C5A059] flex items-center gap-1 text-sm">
                <Coins className="w-4 h-4 fill-[#C5A059]" />
                {state.points.toLocaleString()} pts
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Redeemed Success Notification Banner */}
      <AnimatePresence>
        {lastRedeemedTitle && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="p-4 bg-emerald-50 border border-emerald-300 rounded-2xl flex items-center justify-between shadow-xs text-emerald-900"
          >
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <span className="text-xs sm:text-sm font-bold">
                Successfully redeemed <span className="underline">{lastRedeemedTitle}</span>! Added to your wallet.
              </span>
            </div>
            <button
              onClick={onOpenWallet}
              className="text-xs font-bold text-emerald-800 hover:text-emerald-950 underline shrink-0 cursor-pointer ml-2"
            >
              View in Wallet →
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Category Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {[
          { id: 'all', label: 'All Rewards (13)', icon: Sparkles },
          { id: 'discount', label: 'Discounts & % OFF (5)', icon: Percent },
          { id: 'drink', label: 'Free Drinks & Treats (4)', icon: Coffee },
          { id: 'cash', label: 'Cash Vouchers (3)', icon: Tag },
          { id: 'merch', label: 'Merchandise & Tumbler (2)', icon: Award },
        ].map((tab) => {
          const Icon = tab.icon;
          const isSelected = selectedCategory === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setSelectedCategory(tab.id as any)}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer ${
                isSelected
                  ? 'bg-[#1A2B48] text-white shadow-xs border border-[#1A2B48]'
                  : 'bg-white text-[#6B7280] hover:text-[#1A2B48] hover:bg-[#FDFBF7] border border-[#E5E1DA]'
              }`}
            >
              <Icon className={`w-3.5 h-3.5 ${isSelected ? 'text-[#C5A059]' : 'text-[#6B7280]'}`} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Live Vouchers Grid - Direct In-Page Placement */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredVouchers.map((voucher) => {
          const canAfford = state.points >= voucher.pointsCost;
          const isConfirming = confirmingVoucherId === voucher.id;
          const icon = getVoucherIcon(voucher.category, voucher.title);

          return (
            <div
              key={voucher.id}
              className={`bg-white rounded-2xl border p-5 flex flex-col justify-between relative transition-all shadow-2xs hover:shadow-md ${
                canAfford
                  ? 'border-[#E5E1DA] hover:border-[#C5A059]'
                  : 'border-[#E5E1DA] opacity-85 hover:opacity-100'
              }`}
            >
              {/* Badge */}
              {voucher.badge && (
                <span className="absolute -top-2.5 right-4 bg-[#8B1D24] text-white text-[9px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full shadow-xs">
                  {voucher.badge}
                </span>
              )}

              <div>
                {/* Header with Icon and Highlight Tag */}
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 rounded-xl bg-[#FDFBF7] border border-[#C5A059]/30 flex items-center justify-center text-2xl shrink-0 shadow-2xs">
                    {icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="inline-block text-[11px] font-black text-[#C5A059] bg-[#C5A059]/10 px-2 py-0.5 rounded-md border border-[#C5A059]/20 uppercase tracking-wide mb-1">
                      {voucher.originalValue}
                    </span>
                    <h3 className="font-bold text-sm text-[#1A2B48] leading-tight">
                      {voucher.title}
                    </h3>
                    <span className="text-[11px] text-[#8B1D24] font-medium block mt-0.5">
                      {voucher.chineseTitle}
                    </span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-xs text-[#6B7280] mt-3 leading-relaxed">
                  {voucher.description}
                </p>

                {/* Key Terms */}
                <div className="mt-3 bg-[#FDFBF7] p-2.5 rounded-xl border border-[#E5E1DA]/60 space-y-1">
                  {voucher.terms.slice(0, 2).map((term, idx) => (
                    <div key={idx} className="flex items-start gap-1.5 text-[10px] text-[#6B7280]">
                      <span className="text-[#C5A059] mt-0.5">•</span>
                      <span className="leading-snug">{term}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Action Footer */}
              <div className="mt-4 pt-3.5 border-t border-dashed border-[#E5E1DA] flex items-center justify-between gap-2">
                <div className="flex items-baseline gap-1">
                  <span className="text-lg font-black text-[#C5A059] flex items-center gap-1">
                    <Coins className="w-4 h-4 fill-[#C5A059]" />
                    {voucher.pointsCost}
                  </span>
                  <span className="text-[10px] font-semibold text-[#6B7280]">pts</span>
                </div>

                {isConfirming ? (
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => setConfirmingVoucherId(null)}
                      className="px-2.5 py-1.5 text-xs text-gray-500 hover:text-black font-semibold cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={() => handleRedeem(voucher)}
                      className="bg-[#8B1D24] hover:bg-[#73171D] text-white px-3.5 py-1.5 rounded-xl text-xs font-bold shadow-xs active:scale-95 transition-all cursor-pointer flex items-center gap-1"
                    >
                      <span>Confirm</span>
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => {
                      if (canAfford) setConfirmingVoucherId(voucher.id);
                    }}
                    disabled={!canAfford}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-xs flex items-center gap-1.5 ${
                      canAfford
                        ? 'bg-[#1A2B48] hover:bg-[#121E33] text-[#C5A059] border border-[#C5A059] cursor-pointer active:scale-95'
                        : 'bg-gray-100 text-gray-400 border border-gray-200 cursor-not-allowed'
                    }`}
                  >
                    <span>{canAfford ? 'Redeem Voucher' : `Need ${voucher.pointsCost - state.points} pts`}</span>
                    {canAfford && <ArrowRight className="w-3.5 h-3.5" />}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
