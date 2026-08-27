import React, { useState } from 'react';
import { useGame } from '../context/GameContext';
import { VOUCHER_TEMPLATES } from '../data/vouchers';
import { VoucherType, VoucherTemplate } from '../types';
import { X, Gift, Coins, Check, Sparkles, ShoppingBag, ExternalLink, Ticket, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface RewardsStoreModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenWallet: () => void;
}

export const RewardsStoreModal: React.FC<RewardsStoreModalProps> = ({
  isOpen,
  onClose,
  onOpenWallet,
}) => {
  const { state, redeemVoucher } = useGame();
  const [selectedCategory, setSelectedCategory] = useState<VoucherType | 'all'>('all');
  const [confirmingVoucherId, setConfirmingVoucherId] = useState<string | null>(null);

  if (!isOpen) return null;

  const filteredVouchers =
    selectedCategory === 'all'
      ? VOUCHER_TEMPLATES
      : VOUCHER_TEMPLATES.filter((v) => v.category === selectedCategory);

  const handleRedeem = (template: VoucherTemplate) => {
    const success = redeemVoucher(template);
    if (success) {
      setConfirmingVoucherId(null);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          className="bg-[#F7F3EE] rounded-2xl border border-[#E5E1DA] shadow-2xl max-w-2xl w-full max-h-[85vh] flex flex-col overflow-hidden text-[#1A2B48]"
        >
          {/* Header */}
          <div className="bg-[#1A2B48] text-white px-6 py-4 flex items-center justify-between border-b border-[#C5A059]/40 shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#C5A059]/20 border border-[#C5A059] flex items-center justify-center text-[#C5A059]">
                <Gift className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-base text-[#F7F3EE]">
                  CHAGEE Rewards Exchange · 霸王礼遇坊
                </h3>
                <p className="text-[11px] text-[#C5A059]">
                  Redeem harvest points for free drinks, cash vouchers, & merchandise
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => {
                  onClose();
                  onOpenWallet();
                }}
                className="bg-[#C5A059]/20 hover:bg-[#C5A059]/30 text-[#C5A059] border border-[#C5A059]/50 text-xs px-3 py-1.5 rounded-full font-bold flex items-center gap-1 transition-colors"
              >
                <Ticket className="w-3.5 h-3.5" />
                <span>My Vouchers ({state.redeemedVouchers.filter((v) => !v.isUsed).length})</span>
              </button>
              <button
                onClick={onClose}
                className="p-1 rounded-full text-white/70 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Balance Bar & Category Filter */}
          <div className="bg-white px-6 py-3 border-b border-[#E5E1DA] flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
            <div className="flex items-center gap-2">
              <span className="text-xs text-[#6B7280]">Available Points:</span>
              <span className="text-base font-bold text-[#C5A059] flex items-center gap-1">
                <Coins className="w-4 h-4 fill-[#C5A059]" />
                {state.points.toLocaleString()} pts
              </span>
            </div>

            {/* Category tabs */}
            <div className="flex items-center gap-1 overflow-x-auto pb-1 sm:pb-0">
              {[
                { id: 'all', label: 'All Rewards' },
                { id: 'discount', label: 'Discounts & % OFF' },
                { id: 'drink', label: 'Free Drinks & Treats' },
                { id: 'cash', label: 'Cash Vouchers' },
                { id: 'merch', label: 'Merchandise' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setSelectedCategory(tab.id as any)}
                  className={`px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                    selectedCategory === tab.id
                      ? 'bg-[#1A2B48] text-white shadow-xs'
                      : 'text-[#6B7280] hover:text-[#1A2B48] hover:bg-[#FDFBF7]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Vouchers Grid */}
          <div className="p-6 overflow-y-auto space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {filteredVouchers.map((voucher) => {
                const canAfford = state.points >= voucher.pointsCost;
                const isConfirming = confirmingVoucherId === voucher.id;

                return (
                  <div
                    key={voucher.id}
                    className={`bg-white rounded-xl border p-4 flex flex-col justify-between relative transition-all shadow-2xs hover:shadow-md ${
                      canAfford ? 'border-[#E5E1DA] hover:border-[#C5A059]' : 'border-[#E5E1DA] opacity-80'
                    }`}
                  >
                    {/* Badge */}
                    {voucher.badge && (
                      <span className="absolute -top-2 -right-2 bg-[#8B1D24] text-white text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full shadow-xs">
                        {voucher.badge}
                      </span>
                    )}

                    <div>
                      {/* Category & Title */}
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-lg bg-[#FDFBF7] border border-[#C5A059]/30 flex items-center justify-center text-xl shrink-0">
                          {voucher.category === 'cash' ? '🎫' : voucher.category === 'drink' ? '🫖' : '🎁'}
                        </div>
                        <div>
                          <span className="text-[10px] font-bold text-[#C5A059] uppercase tracking-wider block">
                            {voucher.category.toUpperCase()} REWARD · {voucher.originalValue}
                          </span>
                          <h4 className="font-bold text-sm text-[#1A2B48] leading-snug">
                            {voucher.title}
                          </h4>
                          <span className="text-[11px] text-[#6B7280] block">
                            {voucher.chineseTitle}
                          </span>
                        </div>
                      </div>

                      <p className="text-xs text-[#6B7280] mt-2.5 leading-relaxed line-clamp-2">
                        {voucher.description}
                      </p>

                      {/* Terms preview */}
                      <div className="mt-2 text-[10px] text-gray-500 space-y-0.5">
                        {voucher.terms.slice(0, 1).map((t, idx) => (
                          <div key={idx} className="flex items-center gap-1">
                            <span>•</span>
                            <span className="truncate">{t}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Bottom action row */}
                    <div className="mt-4 pt-3 border-t border-dashed border-[#E5E1DA] flex items-center justify-between">
                      <div className="flex items-baseline gap-1">
                        <span className="text-base font-black text-[#C5A059]">
                          {voucher.pointsCost}
                        </span>
                        <span className="text-[10px] font-semibold text-[#6B7280]">points</span>
                      </div>

                      {isConfirming ? (
                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => setConfirmingVoucherId(null)}
                            className="px-2.5 py-1 text-xs text-gray-500 hover:text-black font-semibold"
                          >
                            Cancel
                          </button>
                          <button
                            onClick={() => handleRedeem(voucher)}
                            className="bg-[#8B1D24] hover:bg-[#73171D] text-white px-3 py-1 rounded-full text-xs font-bold shadow-xs active:scale-95 transition-all"
                          >
                            Confirm!
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => {
                            if (canAfford) setConfirmingVoucherId(voucher.id);
                          }}
                          disabled={!canAfford}
                          className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all shadow-xs flex items-center gap-1 ${
                            canAfford
                              ? 'bg-[#1A2B48] hover:bg-[#121E33] text-[#C5A059] border border-[#C5A059] cursor-pointer active:scale-95'
                              : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                          }`}
                        >
                          <span>{canAfford ? 'Redeem' : 'Need Points'}</span>
                          {canAfford && <ArrowRight className="w-3 h-3" />}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Footer */}
          <div className="bg-white px-6 py-3.5 border-t border-[#E5E1DA] flex items-center justify-between text-xs text-[#6B7280] shrink-0">
            <span className="flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
              Vouchers will be automatically deposited into your Chagee Member Wallet.
            </span>
            <button
              onClick={() => {
                onClose();
                onOpenWallet();
              }}
              className="text-[#1A2B48] font-bold hover:underline flex items-center gap-1"
            >
              <span>View My Wallet</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
