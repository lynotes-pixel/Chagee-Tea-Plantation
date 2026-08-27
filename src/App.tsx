import React, { useState } from 'react';
import { GameProvider, useGame } from './context/GameContext';
import { HeaderBar } from './components/HeaderBar';
import { GardenPlotGrid } from './components/GardenPlotGrid';
import { WarehouseSidebar } from './components/WarehouseSidebar';
import { PlantationFieldExplorer } from './components/PlantationFieldExplorer';
import { PlantSeedModal } from './components/PlantSeedModal';
import { WaterExchangeModal } from './components/WaterExchangeModal';
import { RewardsStoreModal } from './components/RewardsStoreModal';
import { RewardsStoreView } from './components/RewardsStoreView';
import { WalletModal } from './components/WalletModal';
import { CultivarEncyclopediaModal } from './components/CultivarEncyclopediaModal';
import { DailyCheckInModal } from './components/DailyCheckInModal';
import {
  Sprout,
  Compass,
  Gift,
  Ticket,
  BookOpen,
  Calendar,
  X,
  Droplet,
  Sparkles,
  Info,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

type ActiveTab = 'garden' | 'field' | 'rewards';

function MainAppContent() {
  const { state, notifications, dismissNotification } = useGame();

  // Tab State
  const [activeTab, setActiveTab] = useState<ActiveTab>('garden');

  // Modal States
  const [plantModalPlotId, setPlantModalPlotId] = useState<number | null>(null);
  const [isWaterModalOpen, setIsWaterModalOpen] = useState<boolean>(false);
  const [isRewardsModalOpen, setIsRewardsModalOpen] = useState<boolean>(false);
  const [isWalletModalOpen, setIsWalletModalOpen] = useState<boolean>(false);
  const [isEncyclopediaModalOpen, setIsEncyclopediaModalOpen] = useState<boolean>(false);
  const [isCheckInModalOpen, setIsCheckInModalOpen] = useState<boolean>(false);

  return (
    <div className="min-h-screen bg-[#F7F3EE] text-[#1A2B48] flex flex-col font-sans selection:bg-[#C5A059]/30">
      {/* Top Brand Header */}
      <HeaderBar
        onOpenWaterModal={() => setIsWaterModalOpen(true)}
        onOpenQuestsModal={() => setIsCheckInModalOpen(true)}
        onOpenGuideModal={() => setIsEncyclopediaModalOpen(true)}
      />

      {/* Main Navigation Tab Bar */}
      <div className="bg-white border-b border-[#E5E1DA] shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between overflow-x-auto py-2.5 gap-2">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <button
                onClick={() => setActiveTab('garden')}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
                  activeTab === 'garden'
                    ? 'bg-[#1A2B48] text-white shadow-sm'
                    : 'text-[#6B7280] hover:text-[#1A2B48] hover:bg-[#FDFBF7]'
                }`}
              >
                <Sprout className={`w-4 h-4 ${activeTab === 'garden' ? 'text-[#C5A059]' : ''}`} />
                <span>Terrace Garden · 皇家茶园</span>
              </button>

              <button
                onClick={() => setActiveTab('field')}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
                  activeTab === 'field'
                    ? 'bg-[#1A2B48] text-white shadow-sm'
                    : 'text-[#6B7280] hover:text-[#1A2B48] hover:bg-[#FDFBF7]'
                }`}
              >
                <Compass className={`w-4 h-4 ${activeTab === 'field' ? 'text-[#C5A059]' : ''}`} />
                <span>Field Explorer · 寻茶问道</span>
                <span className="text-[10px] bg-[#C5A059]/20 text-[#C5A059] px-1.5 py-0.2 rounded-full">
                  {state.inventory.seeds.length}/10 Seeds
                </span>
              </button>

              <button
                onClick={() => setActiveTab('rewards')}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
                  activeTab === 'rewards'
                    ? 'bg-[#1A2B48] text-white shadow-sm'
                    : 'text-[#6B7280] hover:text-[#1A2B48] hover:bg-[#FDFBF7]'
                }`}
              >
                <Gift className={`w-4 h-4 ${activeTab === 'rewards' ? 'text-[#C5A059]' : ''}`} />
                <span>CHAGEE Rewards · 礼遇坊</span>
              </button>
            </div>

            {/* Quick Action Utilities */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsWalletModalOpen(true)}
                className="px-3 py-1.5 bg-[#FDFBF7] hover:bg-[#F7F3EE] border border-[#C5A059]/40 rounded-xl text-xs font-bold text-[#1A2B48] flex items-center gap-1.5 transition-all shadow-2xs cursor-pointer whitespace-nowrap"
              >
                <Ticket className="w-3.5 h-3.5 text-[#C5A059]" />
                <span className="hidden sm:inline">My Wallet</span>
                <span className="bg-[#1A2B48] text-[#C5A059] text-[10px] px-1.5 py-0.2 rounded-full">
                  {state.redeemedVouchers.filter((v) => !v.isUsed).length}
                </span>
              </button>

              <button
                onClick={() => setIsEncyclopediaModalOpen(true)}
                className="px-3 py-1.5 bg-[#FDFBF7] hover:bg-[#F7F3EE] border border-[#E5E1DA] hover:border-[#C5A059] rounded-xl text-xs font-bold text-[#1A2B48] flex items-center gap-1.5 transition-all shadow-2xs cursor-pointer whitespace-nowrap"
              >
                <BookOpen className="w-3.5 h-3.5 text-[#6B7280]" />
                <span className="hidden sm:inline">Tea Compendium</span>
              </button>

              <button
                onClick={() => setIsCheckInModalOpen(true)}
                className="px-3 py-1.5 bg-[#1A2B48] hover:bg-[#121E33] text-[#C5A059] border border-[#C5A059]/40 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shadow-2xs cursor-pointer whitespace-nowrap"
              >
                <Calendar className="w-3.5 h-3.5 text-[#C5A059]" />
                <span className="hidden sm:inline">Quests</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main App Content Area */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-6">
        {activeTab === 'garden' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Garden Plot Grid (8 columns) */}
            <div className="lg:col-span-8">
              <GardenPlotGrid
                onOpenPlantModal={(plotId) => setPlantModalPlotId(plotId)}
                onOpenWaterModal={() => setIsWaterModalOpen(true)}
                onNavigateToField={() => setActiveTab('field')}
              />
            </div>

            {/* Harvest Warehouse & Quick Rewards (4 columns) */}
            <div className="lg:col-span-4">
              <WarehouseSidebar
                onOpenRewardsModal={() => setIsRewardsModalOpen(true)}
                onOpenWalletModal={() => setIsWalletModalOpen(true)}
                onNavigateToField={() => setActiveTab('field')}
              />
            </div>
          </div>
        )}

        {activeTab === 'field' && (
          <PlantationFieldExplorer onNavigateToGarden={() => setActiveTab('garden')} />
        )}

        {activeTab === 'rewards' && (
          <RewardsStoreView onOpenWallet={() => setIsWalletModalOpen(true)} />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-[#E5E1DA] py-6 text-center text-xs text-[#6B7280]">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-[#1A2B48] font-bold">
            <span className="font-serif text-sm">CHAGEE</span>
            <span className="text-xs font-normal text-[#6B7280]">
              · Original Tea Leaves, Fresh Milk, Modern Heritage
            </span>
          </div>
          <div className="flex items-center gap-4 text-[11px]">
            <button
              onClick={() => setIsEncyclopediaModalOpen(true)}
              className="hover:text-[#1A2B48] underline"
            >
              Tea Compendium
            </button>
            <button
              onClick={() => setIsRewardsModalOpen(true)}
              className="hover:text-[#1A2B48] underline"
            >
              Member Rewards
            </button>
            <span>© CHAGEE Tea Club</span>
          </div>
        </div>
      </footer>

      {/* Floating Dynamic Toast Notifications */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
        <AnimatePresence>
          {notifications.map((n) => (
            <motion.div
              key={n.id}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              className={`p-4 rounded-xl border shadow-xl flex items-start gap-3 pointer-events-auto transition-all ${
                n.type === 'harvest'
                  ? 'bg-[#1A2B48] text-white border-[#C5A059]'
                  : n.type === 'success'
                  ? 'bg-emerald-900 text-white border-emerald-700'
                  : n.type === 'warning'
                  ? 'bg-amber-900 text-white border-amber-700'
                  : 'bg-white text-[#1A2B48] border-[#E5E1DA]'
              }`}
            >
              <div className="shrink-0 mt-0.5">
                {n.type === 'harvest' ? (
                  <Sparkles className="w-5 h-5 text-[#C5A059] animate-spin" />
                ) : n.type === 'success' ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                ) : n.type === 'warning' ? (
                  <AlertTriangle className="w-5 h-5 text-amber-400" />
                ) : (
                  <Info className="w-5 h-5 text-[#C5A059]" />
                )}
              </div>
              <div className="flex-1">
                <h5 className="font-bold text-xs leading-tight">{n.title}</h5>
                <p className="text-[11px] opacity-90 mt-0.5 leading-snug">{n.message}</p>
              </div>
              <button
                onClick={() => dismissNotification(n.id)}
                className="opacity-70 hover:opacity-100 p-0.5"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Modals */}
      <PlantSeedModal
        isOpen={plantModalPlotId !== null}
        plotId={plantModalPlotId}
        onClose={() => setPlantModalPlotId(null)}
        onNavigateToField={() => {
          setPlantModalPlotId(null);
          setActiveTab('field');
        }}
      />

      <WaterExchangeModal
        isOpen={isWaterModalOpen}
        onClose={() => setIsWaterModalOpen(false)}
      />

      <RewardsStoreModal
        isOpen={isRewardsModalOpen}
        onClose={() => setIsRewardsModalOpen(false)}
        onOpenWallet={() => setIsWalletModalOpen(true)}
      />

      <WalletModal
        isOpen={isWalletModalOpen}
        onClose={() => setIsWalletModalOpen(false)}
        onOpenStore={() => setIsRewardsModalOpen(true)}
      />

      <CultivarEncyclopediaModal
        isOpen={isEncyclopediaModalOpen}
        onClose={() => setIsEncyclopediaModalOpen(false)}
        onNavigateToField={() => {
          setIsEncyclopediaModalOpen(false);
          setActiveTab('field');
        }}
      />

      <DailyCheckInModal
        isOpen={isCheckInModalOpen}
        onClose={() => setIsCheckInModalOpen(false)}
        onOpenWaterModal={() => {
          setIsCheckInModalOpen(false);
          setIsWaterModalOpen(true)}
        }
      />
    </div>
  );
}

export default function App() {
  return (
    <GameProvider>
      <MainAppContent />
    </GameProvider>
  );
}
