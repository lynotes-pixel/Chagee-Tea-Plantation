import React, { useState } from 'react';
import { useGame } from '../context/GameContext';
import { CULTIVARS, DAYS_TO_HARVEST } from '../data/cultivars';
import { TeaPlantIllustration } from './TeaPlantIllustration';
import {
  Droplet,
  Sparkles,
  Lock,
  Plus,
  Scissors,
  Check,
  Sun,
  CloudFog,
  CloudRain,
  ChevronDown,
  ChevronUp,
  Info,
  Maximize2,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import teaGardenBg from '../assets/images/tea_garden_terrace_1787798763979.jpg';

interface TeaGardenTerraceVisualProps {
  onOpenPlantModal: (plotId: number) => void;
  onOpenWaterModal: () => void;
  onNavigateToField: () => void;
}

type WeatherMode = 'mist' | 'sun' | 'rain';

export const TeaGardenTerraceVisual: React.FC<TeaGardenTerraceVisualProps> = ({
  onOpenPlantModal,
  onOpenWaterModal,
  onNavigateToField,
}) => {
  const { state, waterPlot, waterAllPlots, unlockPlot, harvestPlot } = useGame();
  
  const [selectedPlotId, setSelectedPlotId] = useState<number | null>(null);
  const [weather, setWeather] = useState<WeatherMode>('sun');
  const [isWateringAllAnim, setIsWateringAllAnim] = useState<boolean>(false);
  const [isCompactBarCollapsed, setIsCompactBarCollapsed] = useState<boolean>(false);

  const unwateredActivePlotsCount = state.plots.filter(
    (p) => p.isUnlocked && p.crop && !p.crop.wateredToday && !p.crop.isReadyForHarvest
  ).length;

  const harvestReadyPlotsCount = state.plots.filter(
    (p) => p.isUnlocked && p.crop && p.crop.isReadyForHarvest
  ).length;

  const selectedPlot = state.plots.find((p) => p.id === selectedPlotId);

  const handleWaterAll = () => {
    setIsWateringAllAnim(true);
    waterAllPlots();
    setTimeout(() => {
      setIsWateringAllAnim(false);
    }, 2000);
  };

  // Group plots into 3 natural mountain terrace tiers
  // Tier 1 (Top/Distant Terrace): Plots 1, 2, 3
  // Tier 2 (Mid Mountain Terrace): Plots 4, 5, 6
  // Tier 3 (Foreground Main Terrace): Plots 7, 8, 9
  const tiers = [
    { name: 'Upper Mountain Crest · 顶峰茶埂', plotIds: [1, 2, 3], scale: 'scale-90', yOffset: 'top-[22%]' },
    { name: 'Mid Mountain Ridge · 云雾茶梯', plotIds: [4, 5, 6], scale: 'scale-100', yOffset: 'top-[50%]' },
    { name: 'Lower Valley Terrace · 皇家御园', plotIds: [7, 8, 9], scale: 'scale-110', yOffset: 'top-[76%]' },
  ];

  return (
    <div className="flex flex-col gap-4">
      {/* Top Garden Ambient Bar */}
      <div className="bg-white px-5 py-3.5 rounded-2xl border border-[#E5E1DA] shadow-xs flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#1A2B48] flex items-center justify-center text-xl shadow-xs border border-[#C5A059] shrink-0 mt-0.5">
            🫖
          </div>
          <div className="flex flex-col">
            {/* Row 1: English Main Header */}
            <h2 className="text-base sm:text-lg font-bold font-serif text-[#1A2B48] leading-tight">
              Imperial Tea Terrace Garden
            </h2>

            {/* Row 2: Chinese Header */}
            <div className="text-xs sm:text-sm font-serif font-bold text-[#8B1D24] mt-0.5">
              皇家茶园
            </div>

            {/* Description */}
            <p className="text-xs text-[#6B7280] mt-1 leading-snug">
              Misty Yunnan terraced mountain · 15-day daily dew watering cycle
            </p>

            {/* Below Description: Terraces Blurb */}
            <div className="mt-1.5 flex items-center">
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#8B1D24] px-2.5 py-0.5 bg-[#8B1D24]/10 rounded-full border border-[#8B1D24]/20">
                {state.plots.filter((p) => p.isUnlocked).length}/{state.plots.length} Terraces
              </span>
            </div>
          </div>
        </div>

        {/* Ambient Tools & Batch Controls */}
        <div className="flex items-center gap-2">
          {/* Weather ambiance toggles */}
          <div className="hidden sm:flex items-center bg-[#F7F3EE] p-1 rounded-xl border border-[#E5E1DA] text-xs">
            <button
              onClick={() => setWeather('sun')}
              className={`px-2.5 py-1 rounded-lg flex items-center gap-1 font-semibold transition-all cursor-pointer ${
                weather === 'sun' ? 'bg-[#1A2B48] text-[#C5A059] shadow-2xs' : 'text-[#6B7280]'
              }`}
              title="Golden Sunrise Ambiance"
            >
              <Sun className="w-3.5 h-3.5" />
              <span>Sunrise</span>
            </button>
            <button
              onClick={() => setWeather('mist')}
              className={`px-2.5 py-1 rounded-lg flex items-center gap-1 font-semibold transition-all cursor-pointer ${
                weather === 'mist' ? 'bg-[#1A2B48] text-[#C5A059] shadow-2xs' : 'text-[#6B7280]'
              }`}
              title="Mountain Mist Ambiance"
            >
              <CloudFog className="w-3.5 h-3.5" />
              <span>Mist</span>
            </button>
            <button
              onClick={() => setWeather('rain')}
              className={`px-2.5 py-1 rounded-lg flex items-center gap-1 font-semibold transition-all cursor-pointer ${
                weather === 'rain' ? 'bg-[#1A2B48] text-[#C5A059] shadow-2xs' : 'text-[#6B7280]'
              }`}
              title="Spring Dew Rain"
            >
              <CloudRain className="w-3.5 h-3.5" />
              <span>Spring Rain</span>
            </button>
          </div>

          {/* Batch Water All */}
          {unwateredActivePlotsCount > 0 && (
            <button
              onClick={handleWaterAll}
              className="bg-[#C5A059] hover:bg-[#B38F46] active:scale-95 text-white px-3.5 py-2 rounded-xl text-xs font-bold shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Droplet className="w-4 h-4 fill-white animate-bounce" />
              <span>Water All ({unwateredActivePlotsCount})</span>
            </button>
          )}

          {harvestReadyPlotsCount > 0 && (
            <div className="bg-[#8B1D24] text-white px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-md animate-pulse">
              <Sparkles className="w-4 h-4 text-[#C5A059]" />
              <span>{harvestReadyPlotsCount} Ready to Harvest!</span>
            </div>
          )}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 🌟 KEY VISUAL: AUTHENTIC SCENIC TEA TERRACE GARDEN LANDSCAPE 🌟 */}
      {/* ========================================================================= */}
      <div className="relative w-full rounded-3xl overflow-hidden shadow-xl border-2 border-[#C5A059]/40 bg-[#121E33] min-h-[540px] sm:min-h-[620px] select-none">
        {/* Background Scenic Photographic Asset */}
        <img
          src={teaGardenBg}
          alt="CHAGEE Mountain Tea Terrace Garden"
          className="absolute inset-0 w-full h-full object-cover object-center filter brightness-[0.92] contrast-[1.05] transition-transform duration-1000"
          referrerPolicy="no-referrer"
        />

        {/* Terraced Hill Stepped Ridge Layer Curves (Visual Depth) */}
        <div className="absolute inset-0 pointer-events-none">
          <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 1000 650">
            {/* Upper Terrace Ridge */}
            <path
              d="M-50 250 Q 250 220, 500 240 T 1050 230 L 1050 650 L -50 650 Z"
              fill="rgba(26, 68, 38, 0.35)"
            />
            {/* Mid Terrace Ridge */}
            <path
              d="M-50 420 Q 300 390, 600 415 T 1050 400 L 1050 650 L -50 650 Z"
              fill="rgba(20, 55, 30, 0.45)"
            />
            {/* Lower Terrace Soil Base */}
            <path
              d="M-50 560 Q 350 530, 700 555 T 1050 540 L 1050 650 L -50 650 Z"
              fill="rgba(15, 42, 22, 0.55)"
            />
          </svg>
        </div>

        {/* Atmospheric Lighting Overlays */}
        {weather === 'sun' && (
          <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/10 via-transparent to-yellow-200/20 pointer-events-none mix-blend-screen" />
        )}
        {weather === 'mist' && (
          <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-sky-100/10 to-transparent pointer-events-none backdrop-blur-[0.5px]" />
        )}
        {weather === 'rain' && (
          <div className="absolute inset-0 bg-slate-900/20 pointer-events-none" />
        )}

        {/* Animated Mist / Rain / Dew Particles */}
        {weather === 'mist' && (
          <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-60">
            <motion.div
              animate={{ x: ['-20%', '10%'] }}
              transition={{ repeat: Infinity, duration: 18, ease: 'linear' }}
              className="w-[140%] h-32 absolute top-20 bg-gradient-to-r from-transparent via-white/25 to-transparent blur-md"
            />
            <motion.div
              animate={{ x: ['10%', '-20%'] }}
              transition={{ repeat: Infinity, duration: 24, ease: 'linear' }}
              className="w-[140%] h-36 absolute top-56 bg-gradient-to-r from-transparent via-white/30 to-transparent blur-lg"
            />
          </div>
        )}

        {/* Rain Drops Animation */}
        {(weather === 'rain' || isWateringAllAnim) && (
          <div className="absolute inset-0 pointer-events-none overflow-hidden z-20">
            <div className="w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-300/10 via-transparent to-transparent animate-pulse" />
            {Array.from({ length: 28 }).map((_, i) => (
              <motion.div
                key={i}
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 650, opacity: [0, 0.8, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 0.8 + (i % 5) * 0.15,
                  delay: (i % 7) * 0.1,
                  ease: 'linear',
                }}
                className="absolute w-0.5 h-6 bg-cyan-200 rounded-full"
                style={{ left: `${(i * 3.7) % 100}%` }}
              />
            ))}
          </div>
        )}

        {/* Floating Golden Tea Leaf & Blossom Particles */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
          {Array.from({ length: 8 }).map((_, i) => (
            <motion.div
              key={i}
              initial={{ y: 550, x: `${i * 12 + 5}%`, opacity: 0, rotate: 0 }}
              animate={{
                y: -50,
                x: `${i * 12 + 10 + Math.sin(i) * 6}%`,
                opacity: [0, 0.8, 0.9, 0],
                rotate: 360,
              }}
              transition={{
                repeat: Infinity,
                duration: 9 + i * 2,
                delay: i * 1.5,
                ease: 'easeInOut',
              }}
              className="absolute text-sm select-none"
            >
              {i % 2 === 0 ? '🍃' : '✨'}
            </motion.div>
          ))}
        </div>

        {/* Terrace Garden Plots Container Layout (3 organic curved tiers) */}
        <div className="relative w-full h-full min-h-[480px] sm:min-h-[620px] p-2 sm:p-6 flex flex-col justify-between z-20">
          {/* Top Banner Tag */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="bg-[#1A2B48]/85 backdrop-blur-md text-white border border-[#C5A059]/60 px-2.5 py-1 sm:px-3.5 sm:py-1.5 rounded-full text-[10px] sm:text-xs font-serif shadow-lg flex items-center gap-1.5 sm:gap-2">
              <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-emerald-400 animate-ping" />
              <span className="font-bold text-[#F7F3EE]">Yunnan Mountain Plateau 1,800m</span>
              <span className="text-[#C5A059]">• 9 Terraced Beds</span>
            </div>

            {/* Quick Tip Pill */}
            <div className="hidden md:flex items-center gap-1.5 bg-black/40 backdrop-blur-md text-white/90 px-3 py-1 rounded-full text-[11px] border border-white/10">
              <Info className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>Tap any tea bush directly to water, sow, or pluck!</span>
            </div>
          </div>

          {/* Interactive Plot Positions mapped across the 3 Terrace Tiers */}
          <div className="my-auto space-y-4 sm:space-y-8 py-1">
            {/* TIER 1: Upper Mountain Crest (Plots 1, 2, 3) */}
            <div className="grid grid-cols-3 gap-1 sm:gap-4 max-w-xs sm:max-w-xl md:max-w-4xl mx-auto w-full px-1 sm:px-4 items-end justify-items-center">
              {state.plots.slice(0, 3).map((plot) => (
                <GardenPlotItem
                  key={plot.id}
                  plot={plot}
                  isSelected={selectedPlotId === plot.id}
                  onSelect={() => setSelectedPlotId(plot.id)}
                  onOpenPlantModal={onOpenPlantModal}
                  onWaterPlot={waterPlot}
                  onHarvestPlot={harvestPlot}
                  onUnlockPlot={unlockPlot}
                  points={state.points}
                  tierScale="scale-90 sm:scale-95"
                />
              ))}
            </div>

            {/* TIER 2: Mid Mountain Ridge (Plots 4, 5, 6) */}
            <div className="grid grid-cols-3 gap-1 sm:gap-4 max-w-xs sm:max-w-xl md:max-w-4xl mx-auto w-full px-1 sm:px-4 items-end justify-items-center">
              {state.plots.slice(3, 6).map((plot) => (
                <GardenPlotItem
                  key={plot.id}
                  plot={plot}
                  isSelected={selectedPlotId === plot.id}
                  onSelect={() => setSelectedPlotId(plot.id)}
                  onOpenPlantModal={onOpenPlantModal}
                  onWaterPlot={waterPlot}
                  onHarvestPlot={harvestPlot}
                  onUnlockPlot={unlockPlot}
                  points={state.points}
                  tierScale="scale-95 sm:scale-100"
                />
              ))}
            </div>

            {/* TIER 3: Lower Foreground Terrace (Plots 7, 8, 9) */}
            <div className="grid grid-cols-3 gap-1 sm:gap-4 max-w-xs sm:max-w-xl md:max-w-4xl mx-auto w-full px-1 sm:px-4 items-end justify-items-center">
              {state.plots.slice(6, 9).map((plot) => (
                <GardenPlotItem
                  key={plot.id}
                  plot={plot}
                  isSelected={selectedPlotId === plot.id}
                  onSelect={() => setSelectedPlotId(plot.id)}
                  onOpenPlantModal={onOpenPlantModal}
                  onWaterPlot={waterPlot}
                  onHarvestPlot={harvestPlot}
                  onUnlockPlot={unlockPlot}
                  points={state.points}
                  tierScale="scale-100 sm:scale-105"
                />
              ))}
            </div>
          </div>

          {/* Bottom Landscape Legend */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-[9px] sm:text-[11px] text-white/80 bg-black/40 backdrop-blur-md px-2.5 py-1.5 sm:px-4 sm:py-2 rounded-2xl border border-white/10">
            <div className="flex items-center gap-2.5 sm:gap-4 flex-wrap">
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-emerald-400" /> Watered
              </span>
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-blue-400" /> Thirsty
              </span>
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-amber-400" /> 15-Day Harvest
              </span>
            </div>

            <button
              onClick={() => setSelectedPlotId(selectedPlotId ? null : 1)}
              className="text-[#C5A059] hover:underline font-bold flex items-center gap-1 cursor-pointer"
            >
              <span>{selectedPlotId ? 'Close Details' : 'Plot Details'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Focused Plot Detail Card (When a plot is clicked - Placed above Quick Plot Manager) */}
      <AnimatePresence>
        {selectedPlot && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="bg-white rounded-2xl p-5 border border-[#C5A059]/60 shadow-lg"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 rounded-xl bg-[#FDFBF7] border border-[#C5A059]/40 flex items-center justify-center text-2xl shrink-0">
                  {!selectedPlot.isUnlocked ? '🔒' : !selectedPlot.crop ? '🌱' : '🫖'}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-bold text-sm text-[#1A2B48]">
                      Terrace Plot #{selectedPlot.id}
                    </h4>
                    <span className="text-[10px] bg-[#1A2B48] text-[#C5A059] px-2 py-0.5 rounded-full font-bold">
                      {selectedPlot.isUnlocked ? 'Unlocked' : 'Locked'}
                    </span>
                  </div>

                  {selectedPlot.crop ? (
                    <p className="text-xs text-[#6B7280] mt-0.5">
                      Cultivar:{' '}
                      <strong className="text-[#1A2B48]">
                        {CULTIVARS[selectedPlot.crop.cultivarId]?.name} (
                        {CULTIVARS[selectedPlot.crop.cultivarId]?.chineseName})
                      </strong>{' '}
                      • Watered {selectedPlot.crop.totalWateredDays}/15 Days
                    </p>
                  ) : selectedPlot.isUnlocked ? (
                    <p className="text-xs text-[#6B7280] mt-0.5">
                      Terrace soil is cleared, fertilized, and ready for tea seed sowing.
                    </p>
                  ) : (
                    <p className="text-xs text-[#6B7280] mt-0.5">
                      Expand your imperial plantation to cultivate more high-yield cultivars.
                    </p>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2">
                {!selectedPlot.isUnlocked ? (
                  <button
                    onClick={() => unlockPlot(selectedPlot.id)}
                    disabled={state.points < selectedPlot.unlockCostPoints}
                    className="px-4 py-2 bg-[#1A2B48] hover:bg-[#121E33] disabled:bg-gray-200 text-[#C5A059] disabled:text-gray-400 border border-[#C5A059] rounded-xl text-xs font-bold shadow-xs transition-all cursor-pointer"
                  >
                    Unlock Plot ({selectedPlot.unlockCostPoints} Pts)
                  </button>
                ) : !selectedPlot.crop ? (
                  <button
                    onClick={() => onOpenPlantModal(selectedPlot.id)}
                    className="px-4 py-2 bg-[#C5A059] hover:bg-[#B38F46] text-white rounded-xl text-xs font-bold shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Sow Tea Seed</span>
                  </button>
                ) : selectedPlot.crop.isReadyForHarvest ? (
                  <button
                    onClick={() => harvestPlot(selectedPlot.id)}
                    className="px-5 py-2 bg-[#8B1D24] hover:bg-[#73171D] text-white rounded-xl text-xs font-bold shadow-md animate-pulse flex items-center gap-1.5 cursor-pointer"
                  >
                    <Scissors className="w-4 h-4" />
                    <span>Harvest Imperial Leaves 🍃</span>
                  </button>
                ) : selectedPlot.crop.wateredToday ? (
                  <div className="px-4 py-2 bg-[#E8F3E9] text-[#2E6F40] rounded-xl text-xs font-bold flex items-center gap-1.5 border border-[#2E6F40]/30">
                    <Check className="w-4 h-4" />
                    <span>Hydrated for Day {selectedPlot.crop.totalWateredDays}</span>
                  </div>
                ) : (
                  <button
                    onClick={() => waterPlot(selectedPlot.id)}
                    className="px-4 py-2 bg-[#1A2B48] hover:bg-[#121E33] text-[#C5A059] border border-[#C5A059] rounded-xl text-xs font-bold shadow-xs flex items-center gap-1.5 cursor-pointer"
                  >
                    <Droplet className="w-4 h-4 fill-[#C5A059]" />
                    <span>Water Plant (1 Pail)</span>
                  </button>
                )}

                <button
                  onClick={() => setSelectedPlotId(null)}
                  className="px-3 py-2 bg-gray-100 hover:bg-gray-200 text-[#6B7280] rounded-xl text-xs font-semibold cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ========================================================================= */}
      {/* 📦 MINIMIZED PLOT MANAGEMENT STRIP / COMPACT BAR (Boxes Minimized!) 📦 */}
      {/* ========================================================================= */}
      <div className="bg-white rounded-2xl border border-[#E5E1DA] shadow-xs overflow-hidden">
        {/* Strip Header */}
        <div
          onClick={() => setIsCompactBarCollapsed(!isCompactBarCollapsed)}
          className="px-5 py-3 bg-[#FDFBF7] border-b border-[#E5E1DA] flex items-center justify-between cursor-pointer hover:bg-[#F7F3EE] transition-colors"
        >
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-[#1A2B48] uppercase tracking-wider">
              Quick Plot Manager · 紧凑管理
            </span>
            <span className="text-[10px] text-[#6B7280] bg-white px-2 py-0.5 rounded-full border border-[#E5E1DA]">
              {state.plots.filter((p) => p.isUnlocked).length} Active Plots
            </span>
          </div>

          <div className="flex items-center gap-2 text-xs font-bold text-[#6B7280]">
            <span>{isCompactBarCollapsed ? 'Expand View' : 'Minimize View'}</span>
            {isCompactBarCollapsed ? (
              <ChevronDown className="w-4 h-4" />
            ) : (
              <ChevronUp className="w-4 h-4" />
            )}
          </div>
        </div>

        {/* Collapsible Minimized Horizontal Strip */}
        <AnimatePresence>
          {!isCompactBarCollapsed && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="p-4"
            >
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-9 gap-2">
                {state.plots.map((plot) => {
                  const crop = plot.crop;
                  const cultivar = crop ? CULTIVARS[crop.cultivarId] : null;
                  const isSelected = selectedPlotId === plot.id;

                  if (!plot.isUnlocked) {
                    return (
                      <div
                        key={plot.id}
                        onClick={() => setSelectedPlotId(plot.id)}
                        className={`p-2.5 rounded-xl border border-dashed text-center flex flex-col items-center justify-center cursor-pointer transition-all ${
                          isSelected
                            ? 'bg-[#1A2B48] text-white border-[#C5A059]'
                            : 'bg-gray-50 border-gray-300 text-gray-400 hover:bg-gray-100'
                        }`}
                      >
                        <Lock className="w-3.5 h-3.5 mb-1" />
                        <span className="text-[10px] font-bold">#{plot.id} Locked</span>
                        <span className="text-[8px] text-[#C5A059] font-mono">
                          {plot.unlockCostPoints} pts
                        </span>
                      </div>
                    );
                  }

                  if (!crop) {
                    return (
                      <div
                        key={plot.id}
                        onClick={() => onOpenPlantModal(plot.id)}
                        className={`p-2.5 rounded-xl border border-dashed text-center flex flex-col items-center justify-center cursor-pointer transition-all ${
                          isSelected
                            ? 'bg-[#1A2B48] text-white border-[#C5A059]'
                            : 'bg-[#FDFBF7] border-[#C5A059]/40 hover:border-[#C5A059] text-[#1A2B48]'
                        }`}
                      >
                        <Plus className="w-3.5 h-3.5 text-[#C5A059] mb-0.5" />
                        <span className="text-[10px] font-bold">#{plot.id} Empty</span>
                        <span className="text-[8px] text-[#C5A059] font-bold">+ Sow Seed</span>
                      </div>
                    );
                  }

                  const isReady = crop.isReadyForHarvest;

                  return (
                    <div
                      key={plot.id}
                      onClick={() => setSelectedPlotId(plot.id)}
                      className={`p-2.5 rounded-xl border text-center flex flex-col items-center justify-center cursor-pointer transition-all ${
                        isReady
                          ? 'bg-[#FEF9E7] border-[#C5A059] text-[#8B1D24] shadow-xs'
                          : isSelected
                          ? 'bg-[#1A2B48] text-white border-[#C5A059]'
                          : crop.wateredToday
                          ? 'bg-[#F0FDF4] border-[#86EFAC] text-[#166534]'
                          : 'bg-white border-[#E5E1DA] hover:border-[#C5A059] text-[#1A2B48]'
                      }`}
                    >
                      <div className="flex items-center gap-1 mb-0.5">
                        <span className="text-xs">
                          {isReady ? '🫖' : crop.totalWateredDays >= 8 ? '🌿' : '🌱'}
                        </span>
                        <span className="text-[10px] font-bold">#{plot.id}</span>
                      </div>

                      <span className="text-[9px] font-bold truncate max-w-[65px]">
                        {cultivar?.name.split(' ')[0] || 'Tea'}
                      </span>

                      {/* Status indicator */}
                      <span
                        className={`text-[8px] font-bold px-1.5 py-0.2 rounded-full mt-1 ${
                          isReady
                            ? 'bg-[#8B1D24] text-white animate-pulse'
                            : crop.wateredToday
                            ? 'bg-[#DCFCE7] text-[#166534]'
                            : 'bg-blue-100 text-blue-800'
                        }`}
                      >
                        {isReady ? 'Ready!' : `D${crop.totalWateredDays}/15`}
                      </span>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

// =============================================================================
// Individual Interactive Garden Plot Item embedded directly in the Landscape
// =============================================================================
interface GardenPlotItemProps {
  plot: any;
  isSelected: boolean;
  onSelect: () => void;
  onOpenPlantModal: (plotId: number) => void;
  onWaterPlot: (plotId: number) => void;
  onHarvestPlot: (plotId: number) => void;
  onUnlockPlot: (plotId: number) => void;
  points: number;
  tierScale: string;
}

const GardenPlotItem: React.FC<GardenPlotItemProps> = ({
  plot,
  isSelected,
  onSelect,
  onOpenPlantModal,
  onWaterPlot,
  onHarvestPlot,
  onUnlockPlot,
  points,
  tierScale,
}) => {
  const crop = plot.crop;
  const cultivar = crop ? CULTIVARS[crop.cultivarId] : null;
  const isReady = crop?.isReadyForHarvest;

  // 1. LOCKED PLOT on Terrace
  if (!plot.isUnlocked) {
    const canAfford = points >= plot.unlockCostPoints;
    return (
      <motion.div
        whileHover={{ scale: 1.05 }}
        onClick={onSelect}
        className={`flex flex-col items-center justify-center cursor-pointer transition-all ${tierScale} relative group`}
      >
        {/* Soil Base / Terrace Ground */}
        <div className="relative w-20 h-14 sm:w-28 sm:h-20 flex items-center justify-center">
          <svg viewBox="0 0 100 60" className="w-full h-full filter drop-shadow-md opacity-70">
            <ellipse cx="50" cy="40" rx="40" ry="14" fill="#2C241E" />
            <ellipse cx="50" cy="38" rx="34" ry="10" fill="#3D322A" />
          </svg>

          {/* Wooden Lock Stake */}
          <div className="absolute -top-2.5 sm:-top-3 flex flex-col items-center bg-[#1A2B48]/90 text-white border border-[#C5A059]/60 px-1.5 py-0.5 sm:px-2.5 sm:py-1 rounded-lg sm:rounded-xl shadow-lg backdrop-blur-xs">
            <Lock className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-[#C5A059] mb-0.5" />
            <span className="text-[8px] sm:text-[9px] font-bold">Plot #{plot.id}</span>
            <span className="text-[7px] sm:text-[8px] text-[#C5A059] font-mono">{plot.unlockCostPoints} pts</span>
          </div>
        </div>
      </motion.div>
    );
  }

  // 2. EMPTY PLOT -> Ready to Plant
  if (!crop) {
    return (
      <motion.div
        whileHover={{ scale: 1.08 }}
        onClick={() => onOpenPlantModal(plot.id)}
        className={`flex flex-col items-center justify-center cursor-pointer transition-all ${tierScale} relative group`}
      >
        {/* Soil Bed */}
        <TeaPlantIllustration
          stage={0}
          isWateredToday={false}
          isReadyForHarvest={false}
        />

        {/* Floating Wooden Bamboo Plant Stake */}
        <div className="absolute -top-3 sm:-top-4 bg-[#FDFBF7]/95 group-hover:bg-[#1A2B48] group-hover:text-white border border-dashed border-[#C5A059] px-1.5 py-0.5 sm:px-2.5 sm:py-1 rounded-lg sm:rounded-xl shadow-lg transition-all flex flex-col items-center">
          <div className="flex items-center gap-0.5 sm:gap-1">
            <Plus className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-[#C5A059] group-hover:text-white animate-bounce" />
            <span className="text-[8px] sm:text-[10px] font-bold text-[#1A2B48] group-hover:text-white">
              Plot #{plot.id}
            </span>
          </div>
          <span className="text-[7px] sm:text-[8px] text-[#C5A059] font-bold uppercase tracking-wider">
            Sow Seed
          </span>
        </div>
      </motion.div>
    );
  }

  // 3. ACTIVE TEA PLANT (Growing or Ready to Pluck)
  const stage = crop.totalWateredDays;

  return (
    <motion.div
      whileHover={{ scale: 1.06 }}
      onClick={onSelect}
      className={`flex flex-col items-center justify-center cursor-pointer transition-all ${tierScale} relative group`}
    >
      {/* Botanical Illustrated Tea Bush on Soil */}
      <TeaPlantIllustration
        stage={stage}
        cultivar={cultivar}
        isWateredToday={crop.wateredToday}
        isReadyForHarvest={isReady}
      />

      {/* Floating Status Marker / Name Tag */}
      <div
        className={`absolute -top-4 sm:-top-5 flex flex-col items-center px-1.5 py-0.5 sm:px-2.5 sm:py-1 rounded-lg sm:rounded-xl shadow-xl backdrop-blur-md border transition-all z-30 max-w-[90px] sm:max-w-none ${
          isReady
            ? 'bg-[#8B1D24] text-white border-[#C5A059] ring-2 ring-[#C5A059]/50 animate-bounce'
            : isSelected
            ? 'bg-[#1A2B48] text-white border-[#C5A059]'
            : 'bg-white/95 text-[#1A2B48] border-[#E5E1DA]'
        }`}
      >
        <div className="flex items-center gap-1">
          <span className="text-[8px] sm:text-[9px] font-bold truncate">
            #{plot.id} {cultivar?.name.split(' ')[0]}
          </span>
        </div>

        {/* Growth Day or Harvest Status */}
        <div className="flex items-center gap-1 mt-0.5">
          {isReady ? (
            <span className="text-[7px] sm:text-[8px] font-bold text-[#FFE082] uppercase tracking-wider flex items-center gap-0.5">
              <Sparkles className="w-2 h-2 sm:w-2.5 sm:h-2.5" /> Pluck!
            </span>
          ) : (
            <span
              className={`text-[7px] sm:text-[8px] font-bold ${
                crop.wateredToday ? 'text-emerald-600' : 'text-blue-600'
              }`}
            >
              Day {crop.totalWateredDays}/15
            </span>
          )}
        </div>
      </div>

      {/* On-Plant Quick Action Buttons */}
      <div className="absolute -bottom-1.5 sm:-bottom-2 z-30">
        {isReady ? (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onHarvestPlot(plot.id);
            }}
            className="px-2 py-0.5 sm:px-3 sm:py-1 bg-[#C5A059] hover:bg-[#B38F46] text-white text-[8px] sm:text-[10px] font-bold rounded-full shadow-lg flex items-center gap-1 active:scale-95 cursor-pointer border border-white"
          >
            <Scissors className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
            <span>Harvest</span>
          </button>
        ) : !crop.wateredToday ? (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onWaterPlot(plot.id);
            }}
            className="px-2 py-0.5 sm:px-2.5 sm:py-0.8 bg-blue-600 hover:bg-blue-700 text-white text-[8px] sm:text-[9px] font-bold rounded-full shadow-lg flex items-center gap-1 active:scale-95 cursor-pointer animate-pulse border border-white"
          >
            <Droplet className="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-white" />
            <span>Water</span>
          </button>
        ) : (
          <div className="w-4 h-4 sm:w-5 sm:h-5 bg-emerald-600 text-white rounded-full flex items-center justify-center shadow-md border border-white">
            <Check className="w-2.5 h-2.5 sm:w-3 sm:h-3 stroke-[3]" />
          </div>
        )}
      </div>
    </motion.div>
  );
};
