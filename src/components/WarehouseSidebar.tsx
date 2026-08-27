import React, { useState } from 'react';
import { useGame } from '../context/GameContext';
import { CULTIVARS, CULTIVAR_LIST } from '../data/cultivars';
import { VOUCHER_TEMPLATES } from '../data/vouchers';
import { VoucherTemplate } from '../types';
import { Coins, Sparkles, Gift, Ticket, ArrowRight, Check, ShoppingBag, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

interface WarehouseSidebarProps {
  onOpenRewardsModal: () => void;
  onOpenWalletModal: () => void;
  onNavigateToField: () => void;
}

export const WarehouseSidebar: React.FC<WarehouseSidebarProps> = ({
  onOpenRewardsModal,
  onOpenWalletModal,
  onNavigateToField,
}) => {
  const { state, exchangeLeavesForPoints, exchangeAllLeavesForPoints, redeemVoucher } = useGame();
  const [selectedExchangeCultivar, setSelectedExchangeCultivar] = useState<string | null>(null);
  const [exchangeCount, setExchangeCount] = useState<number>(10);

  const leafCounts = state.inventory.leafCounts;
  const totalHarvestedLeaves = Object.values(leafCounts).reduce<number>(
    (acc, curr) => acc + (Number(curr) || 0),
    0
  );

  // Quick redeem voucher preview items
  const featuredVouchers = VOUCHER_TEMPLATES.slice(0, 3);
  const activeRedeemedCount = state.redeemedVouchers.filter((v) => !v.isUsed).length;

  const handleOpenExchangeModal = (cultivarId: string) => {
    const available = leafCounts[cultivarId] || 0;
    if (available > 0) {
      setSelectedExchangeCultivar(cultivarId);
      setExchangeCount(Math.min(available, 20));
    }
  };

  const handleConfirmExchange = () => {
    if (selectedExchangeCultivar) {
      exchangeLeavesForPoints(selectedExchangeCultivar, exchangeCount);
      setSelectedExchangeCultivar(null);
    }
  };

  return (
    <aside className="flex flex-col gap-5 text-[#1A2B48]">
      {/* Exploration Banner Card */}
      <div className="bg-white rounded-2xl p-5 shadow-xs border border-[#E5E1DA]">
        <div className="flex items-center justify-between border-b border-[#E5E1DA] pb-2 mb-3">
          <h3 className="font-bold text-xs uppercase tracking-wider text-[#1A2B48]">
            Field Expedition
          </h3>
          <span className="text-[10px] font-bold text-[#C5A059] bg-[#FDFBF7] px-2 py-0.5 rounded-full border border-[#C5A059]/30">
            Endless Seeds
          </span>
        </div>

        <div className="relative h-28 w-full bg-[#1A2B48] rounded-xl overflow-hidden mb-3 border border-[#C5A059]/40 shadow-inner">
          <div className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_center,_#C5A059_0%,_transparent_70%)]" />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-3 text-white">
            <span className="text-2xl mb-1">🧭</span>
            <p className="text-white text-xs font-semibold leading-tight">
              Venture into the misty hills to forage rare wild seeds
            </p>
            <span className="text-[10px] text-[#C5A059] mt-0.5">
              Pouch: {state.inventory.seeds.length}/10 Seeds
            </span>
          </div>
        </div>

        <button
          onClick={onNavigateToField}
          className="w-full py-2.5 bg-[#1A2B48] hover:bg-[#121E33] active:scale-98 text-white rounded-xl text-xs font-bold shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer border border-[#C5A059]/40"
        >
          <span>Navigate Plantation Field</span>
          <ArrowRight className="w-3.5 h-3.5 text-[#C5A059]" />
        </button>
      </div>

      {/* Harvest Warehouse & Leaves Inventory */}
      <div className="bg-white rounded-2xl p-5 shadow-xs border border-[#E5E1DA] flex flex-col">
        <div className="flex items-center justify-between border-b border-[#E5E1DA] pb-2.5 mb-3">
          <div>
            <h3 className="font-bold text-xs uppercase tracking-wider text-[#1A2B48]">
              Harvest Warehouse · 茶仓
            </h3>
            <p className="text-[10px] text-[#6B7280]">
              {totalHarvestedLeaves} Total Leaves Ready for Exchange
            </p>
          </div>
          {totalHarvestedLeaves > 0 && (
            <button
              onClick={exchangeAllLeavesForPoints}
              className="text-[11px] font-bold text-[#C5A059] hover:underline flex items-center gap-1 cursor-pointer bg-[#FDFBF7] px-2 py-0.5 rounded-full border border-[#C5A059]/30"
              title="Exchange all leaves for points instantly"
            >
              <Coins className="w-3 h-3" />
              <span>Exchange All</span>
            </button>
          )}
        </div>

        {/* Leaves inventory list by cultivar */}
        <div className="space-y-2.5 max-h-[260px] overflow-y-auto pr-1">
          {CULTIVAR_LIST.map((cultivar) => {
            const count = leafCounts[cultivar.id] || 0;
            return (
              <div
                key={cultivar.id}
                className="flex items-center justify-between p-2.5 bg-[#FDFBF7] hover:bg-white rounded-xl border border-[#C5A059]/15 transition-all shadow-2xs group"
              >
                <div className="flex items-center gap-2.5">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold border"
                    style={{
                      backgroundColor: cultivar.accentColor,
                      borderColor: cultivar.color + '40',
                      color: cultivar.color,
                    }}
                  >
                    🍃
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-[#1A2B48] group-hover:text-[#8B1D24] transition-colors leading-tight">
                      {cultivar.name}
                    </span>
                    <span className="text-[10px] text-[#6B7280]">
                      {count} leaves · {cultivar.pointValuePerLeaf} pts each
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-black text-[#1A2B48]">
                    {count > 0 ? count : <span className="text-gray-400 font-normal">0</span>}
                  </span>
                  {count > 0 ? (
                    <button
                      onClick={() => handleOpenExchangeModal(cultivar.id)}
                      className="text-[10px] font-bold bg-[#C5A059] hover:bg-[#B38F46] text-white px-2 py-1 rounded-md shadow-xs transition-all cursor-pointer"
                    >
                      Sell
                    </button>
                  ) : (
                    <span className="text-[10px] text-gray-400 px-2 py-1">Empty</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Inline Exchange Modal Dialog if selected */}
        {selectedExchangeCultivar && (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-3 p-3 bg-amber-50/80 border border-amber-300 rounded-xl space-y-2"
          >
            {(() => {
              const cult = CULTIVARS[selectedExchangeCultivar];
              const available = leafCounts[selectedExchangeCultivar] || 0;
              const pointsEarned = exchangeCount * cult.pointValuePerLeaf;

              return (
                <>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-[#1A2B48]">Exchange {cult.chineseName}</span>
                    <button
                      onClick={() => setSelectedExchangeCultivar(null)}
                      className="text-gray-500 hover:text-black text-xs"
                    >
                      ✕
                    </button>
                  </div>
                  <div className="flex items-center justify-between text-xs text-[#6B7280]">
                    <span>Quantity to sell ({available} available):</span>
                    <span className="font-bold text-[#1A2B48]">{exchangeCount} leaves</span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={available}
                    value={exchangeCount}
                    onChange={(e) => setExchangeCount(Number(e.target.value))}
                    className="w-full accent-[#C5A059] cursor-pointer"
                  />
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span>Reward Points:</span>
                    <span className="text-[#C5A059]">+{pointsEarned} Points</span>
                  </div>
                  <button
                    onClick={handleConfirmExchange}
                    className="w-full py-1.5 bg-[#C5A059] hover:bg-[#B38F46] text-white rounded-lg text-xs font-bold shadow-xs cursor-pointer"
                  >
                    Confirm Sell (+{pointsEarned} pts)
                  </button>
                </>
              );
            })()}
          </motion.div>
        )}

        {/* Member Voucher Rewards Showcase */}
        <div className="mt-5 pt-4 border-t border-dashed border-[#E5E1DA]">
          <div className="flex items-center justify-between text-xs font-bold mb-3">
            <span className="flex items-center gap-1.5 text-[#1A2B48]">
              <Gift className="w-3.5 h-3.5 text-[#C5A059]" />
              Redeemable Rewards
            </span>
            <button
              onClick={onOpenRewardsModal}
              className="text-[#C5A059] hover:underline text-[11px] font-bold flex items-center gap-0.5 cursor-pointer"
            >
              <span>View Store</span>
              <ChevronRight className="w-3 h-3" />
            </button>
          </div>

          {/* Quick voucher cards preview */}
          <div className="grid grid-cols-2 gap-2">
            {featuredVouchers.slice(0, 2).map((voucher) => {
              const canRedeem = state.points >= voucher.pointsCost;
              return (
                <div
                  key={voucher.id}
                  onClick={onOpenRewardsModal}
                  className="p-2.5 border border-[#E5E1DA] hover:border-[#C5A059] bg-[#FDFBF7] rounded-xl flex flex-col items-center text-center cursor-pointer transition-all shadow-2xs hover:shadow-xs group"
                >
                  <span className="text-xl mb-1 group-hover:scale-110 transition-transform">
                    {voucher.category === 'cash' ? '🎫' : '🫖'}
                  </span>
                  <span className="text-[9px] uppercase font-bold text-[#6B7280] tracking-wider truncate w-full">
                    {voucher.originalValue} Voucher
                  </span>
                  <span className="text-[11px] font-bold text-[#1A2B48] mt-0.5">
                    {voucher.pointsCost} Points
                  </span>
                  <span
                    className={`text-[9px] font-bold px-1.5 py-0.2 rounded-full mt-1.5 ${
                      canRedeem ? 'bg-emerald-100 text-emerald-800' : 'bg-gray-100 text-gray-500'
                    }`}
                  >
                    {canRedeem ? 'Ready' : 'Need Pts'}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Member Wallet Quick Banner */}
          <button
            onClick={onOpenWalletModal}
            className="w-full mt-3 py-2 bg-[#FDFBF7] hover:bg-[#F7F3EE] border border-[#C5A059]/40 rounded-xl text-xs font-bold text-[#1A2B48] flex items-center justify-between px-3 cursor-pointer transition-all shadow-2xs"
          >
            <div className="flex items-center gap-2">
              <Ticket className="w-4 h-4 text-[#C5A059]" />
              <span>My Member Vouchers</span>
            </div>
            <span className="bg-[#1A2B48] text-[#C5A059] text-[10px] font-bold px-2 py-0.5 rounded-full">
              {activeRedeemedCount} Active
            </span>
          </button>
        </div>
      </div>
    </aside>
  );
};
