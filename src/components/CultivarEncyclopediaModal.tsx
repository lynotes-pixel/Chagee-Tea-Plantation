import React, { useState } from 'react';
import { CULTIVAR_LIST } from '../data/cultivars';
import { Cultivar } from '../types';
import { X, BookOpen, Sparkles, Droplet, Coffee, Award, Compass, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CultivarEncyclopediaModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateToField: () => void;
}

export const CultivarEncyclopediaModal: React.FC<CultivarEncyclopediaModalProps> = ({
  isOpen,
  onClose,
  onNavigateToField,
}) => {
  const [selectedCultivar, setSelectedCultivar] = useState<Cultivar>(CULTIVAR_LIST[0]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          className="bg-[#F7F3EE] rounded-2xl border border-[#E5E1DA] shadow-2xl max-w-3xl w-full max-h-[85vh] flex flex-col overflow-hidden text-[#1A2B48]"
        >
          {/* Header */}
          <div className="bg-[#1A2B48] text-white px-6 py-4 flex items-center justify-between border-b border-[#C5A059]/40 shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#C5A059]/20 border border-[#C5A059] flex items-center justify-center text-[#C5A059]">
                <BookOpen className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-base text-[#F7F3EE]">
                  CHAGEE Botanical Tea Compendium · 东方茶经
                </h3>
                <p className="text-[11px] text-[#C5A059]">
                  Heritage cultivar profiles, terroir origins, and signature tea recipes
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

          {/* Master Detail Layout */}
          <div className="flex-1 overflow-hidden grid grid-cols-1 md:grid-cols-12">
            {/* Sidebar list */}
            <div className="md:col-span-4 bg-white border-r border-[#E5E1DA] overflow-y-auto p-3 space-y-2">
              <span className="text-[10px] font-bold text-[#6B7280] uppercase tracking-wider px-2 block">
                Heritage Varieties ({CULTIVAR_LIST.length})
              </span>
              {CULTIVAR_LIST.map((c) => {
                const isSelected = selectedCultivar.id === c.id;
                return (
                  <div
                    key={c.id}
                    onClick={() => setSelectedCultivar(c)}
                    className={`p-3 rounded-xl cursor-pointer transition-all flex items-center gap-3 border ${
                      isSelected
                        ? 'bg-[#FDFBF7] border-[#C5A059] shadow-xs'
                        : 'border-transparent hover:bg-gray-50'
                    }`}
                  >
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center text-xl shrink-0 border"
                      style={{
                        backgroundColor: c.accentColor,
                        borderColor: c.color + '40',
                      }}
                    >
                      🍃
                    </div>
                    <div className="overflow-hidden">
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-xs text-[#1A2B48] truncate">
                          {c.name}
                        </span>
                      </div>
                      <span className="text-[10px] text-[#6B7280] block">
                        {c.chineseName}
                      </span>
                      <span
                        className="text-[8px] font-bold uppercase px-1.5 py-0.2 rounded-full inline-block mt-0.5"
                        style={{
                          backgroundColor: c.accentColor,
                          color: c.color,
                        }}
                      >
                        {c.rarity}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Main Detail view */}
            <div className="md:col-span-8 p-6 overflow-y-auto bg-[#F7F3EE] flex flex-col justify-between">
              <div className="space-y-4">
                {/* Hero profile card */}
                <div className="bg-white rounded-2xl p-5 border border-[#E5E1DA] shadow-xs">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span
                          className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full"
                          style={{
                            backgroundColor: selectedCultivar.accentColor,
                            color: selectedCultivar.color,
                          }}
                        >
                          {selectedCultivar.rarity} Cultivar
                        </span>
                        <span className="text-xs text-[#6B7280] font-serif">
                          15-Day Growth Cycle
                        </span>
                      </div>
                      <h3 className="text-xl font-bold font-serif text-[#1A2B48] mt-1">
                        {selectedCultivar.name}
                      </h3>
                      <p className="text-sm font-bold text-[#C5A059]">
                        {selectedCultivar.chineseName}
                      </p>
                    </div>

                    <div
                      className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl shadow-xs border"
                      style={{
                        backgroundColor: selectedCultivar.accentColor,
                        borderColor: selectedCultivar.color + '40',
                      }}
                    >
                      🫖
                    </div>
                  </div>

                  <p className="text-xs text-[#6B7280] mt-3 leading-relaxed border-t border-[#E5E1DA] pt-3">
                    {selectedCultivar.description}
                  </p>
                </div>

                {/* Plantation Metrics */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  <div className="bg-white p-3 rounded-xl border border-[#E5E1DA]">
                    <span className="text-[10px] text-[#6B7280] block">Harvest Yield</span>
                    <span className="text-sm font-bold text-[#1A2B48] mt-0.5">
                      {selectedCultivar.minYield} - {selectedCultivar.maxYield} Leaves
                    </span>
                  </div>
                  <div className="bg-white p-3 rounded-xl border border-[#E5E1DA]">
                    <span className="text-[10px] text-[#6B7280] block">Exchange Value</span>
                    <span className="text-sm font-bold text-[#C5A059] mt-0.5">
                      {selectedCultivar.pointValuePerLeaf} Pts / Leaf
                    </span>
                  </div>
                  <div className="bg-white p-3 rounded-xl border border-[#E5E1DA] col-span-2 sm:col-span-1">
                    <span className="text-[10px] text-[#6B7280] block">Watering Cycle</span>
                    <span className="text-sm font-bold text-[#2E6F40] mt-0.5">
                      15 Consecutive Days
                    </span>
                  </div>
                </div>

                {/* Signature Drink Match */}
                <div className="bg-[#1A2B48] text-white p-4 rounded-xl border border-[#C5A059]/40 shadow-xs">
                  <div className="flex items-center gap-2 mb-1.5">
                    <Coffee className="w-4 h-4 text-[#C5A059]" />
                    <span className="text-xs font-bold text-[#C5A059] uppercase tracking-wider">
                      CHAGEE Flagship Drink Pairing
                    </span>
                  </div>
                  <h4 className="font-bold text-sm text-[#F7F3EE]">
                    {selectedCultivar.signatureDrink}
                  </h4>
                  <p className="text-[11px] text-white/70 mt-1">
                    Freshly picked leaves from your garden supply the authentic tea base for this renowned beverage.
                  </p>
                </div>
              </div>

              {/* Bottom CTA */}
              <div className="mt-6 pt-4 border-t border-[#E5E1DA] flex items-center justify-between">
                <span className="text-xs text-[#6B7280]">
                  Seeds can be foraged freely in the plantation fields.
                </span>
                <button
                  onClick={() => {
                    onClose();
                    onNavigateToField();
                  }}
                  className="px-4 py-2 bg-[#C5A059] hover:bg-[#B38F46] text-white rounded-xl text-xs font-bold shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <Compass className="w-4 h-4" />
                  <span>Forage This Cultivar</span>
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
