import React, { useState } from 'react';
import { useGame } from '../context/GameContext';
import { X, Ticket, Copy, Check, QrCode, Sparkles, ExternalLink, Clock, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface WalletModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenStore: () => void;
}

export const WalletModal: React.FC<WalletModalProps> = ({
  isOpen,
  onClose,
  onOpenStore,
}) => {
  const { state, useVoucher, showToast } = useGame();
  const [activeTab, setActiveTab] = useState<'available' | 'used'>('available');
  const [selectedVoucherForQR, setSelectedVoucherForQR] = useState<string | null>(null);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  if (!isOpen) return null;

  const activeVouchers = state.redeemedVouchers.filter((v) => !v.isUsed);
  const usedVouchers = state.redeemedVouchers.filter((v) => v.isUsed);
  const displayedVouchers = activeTab === 'available' ? activeVouchers : usedVouchers;

  const handleCopy = (code: string) => {
    navigator.clipboard?.writeText(code);
    setCopiedCode(code);
    showToast('Code Copied', `Voucher code ${code} copied to clipboard!`, 'info');
    setTimeout(() => setCopiedCode(null), 2500);
  };

  const handleUseInStore = (voucherId: string) => {
    useVoucher(voucherId);
    setSelectedVoucherForQR(null);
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
                <Ticket className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-base text-[#F7F3EE]">
                  CHAGEE Member Wallet · 霸王会员券包
                </h3>
                <p className="text-[11px] text-[#C5A059]">
                  Show QR code at in-store cashier or apply code for online mobile pickup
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

          {/* Sub Navigation */}
          <div className="bg-white px-6 py-3 border-b border-[#E5E1DA] flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setActiveTab('available')}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  activeTab === 'available'
                    ? 'bg-[#1A2B48] text-white shadow-xs'
                    : 'text-[#6B7280] hover:bg-[#FDFBF7]'
                }`}
              >
                Available ({activeVouchers.length})
              </button>
              <button
                onClick={() => setActiveTab('used')}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  activeTab === 'used'
                    ? 'bg-[#1A2B48] text-white shadow-xs'
                    : 'text-[#6B7280] hover:bg-[#FDFBF7]'
                }`}
              >
                Redeemed History ({usedVouchers.length})
              </button>
            </div>

            <button
              onClick={() => {
                onClose();
                onOpenStore();
              }}
              className="text-xs font-bold text-[#C5A059] hover:underline flex items-center gap-1 cursor-pointer"
            >
              <span>+ Get More Rewards</span>
            </button>
          </div>

          {/* Body List */}
          <div className="p-6 overflow-y-auto space-y-4">
            {displayedVouchers.length === 0 ? (
              <div className="text-center py-12 px-4 bg-white rounded-2xl border border-[#E5E1DA]">
                <div className="w-16 h-16 mx-auto bg-[#FDFBF7] border border-[#C5A059]/30 rounded-full flex items-center justify-center text-3xl mb-3">
                  🎟️
                </div>
                <h4 className="font-serif font-bold text-[#1A2B48] text-base mb-1">
                  {activeTab === 'available' ? 'No Active Vouchers Found' : 'No Used History Yet'}
                </h4>
                <p className="text-xs text-[#6B7280] max-w-sm mx-auto mb-4">
                  {activeTab === 'available'
                    ? 'Harvest tea leaves in your garden and exchange them for points to redeem free drinks & vouchers!'
                    : 'Your used voucher records will appear here after scanning at stores.'}
                </p>
                {activeTab === 'available' && (
                  <button
                    onClick={() => {
                      onClose();
                      onOpenStore();
                    }}
                    className="inline-flex items-center gap-1.5 bg-[#C5A059] hover:bg-[#B38F46] text-white px-5 py-2 rounded-full text-xs font-bold shadow-md transition-all cursor-pointer"
                  >
                    <span>Browse Rewards Store</span>
                  </button>
                )}
              </div>
            ) : (
              <div className="space-y-3">
                {displayedVouchers.map((voucher) => {
                  const isQRSelected = selectedVoucherForQR === voucher.id;

                  return (
                    <div
                      key={voucher.id}
                      className={`bg-white rounded-xl border p-4 transition-all shadow-2xs ${
                        voucher.isUsed
                          ? 'border-[#E5E1DA] opacity-60 bg-gray-50'
                          : 'border-[#E5E1DA] hover:border-[#C5A059]'
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="flex items-start gap-3">
                          <div className="w-12 h-12 rounded-xl bg-[#FDFBF7] border border-[#C5A059]/40 flex items-center justify-center text-2xl shrink-0">
                            {voucher.template.category === 'cash' ? '🎫' : '🫖'}
                          </div>

                          <div>
                            <div className="flex items-center gap-2">
                              <h4 className="font-bold text-sm text-[#1A2B48]">
                                {voucher.template.title}
                              </h4>
                              {voucher.template.badge && (
                                <span className="bg-[#8B1D24] text-white text-[9px] font-bold px-2 py-0.2 rounded-full uppercase">
                                  {voucher.template.badge}
                                </span>
                              )}
                            </div>
                            <p className="text-[11px] text-[#6B7280]">
                              {voucher.template.chineseTitle}
                            </p>
                            <div className="flex items-center gap-3 text-[10px] text-gray-500 mt-1">
                              <span className="flex items-center gap-1">
                                <Clock className="w-3 h-3 text-[#C5A059]" />
                                Expires: {voucher.expiresAt}
                              </span>
                              <span>•</span>
                              <span className="font-mono font-bold text-[#1A2B48]">
                                Code: {voucher.code}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Action buttons */}
                        {!voucher.isUsed && (
                          <div className="flex items-center gap-2 self-end sm:self-center">
                            <button
                              onClick={() => handleCopy(voucher.code)}
                              className="px-3 py-1.5 bg-[#FDFBF7] hover:bg-gray-100 border border-[#E5E1DA] rounded-lg text-xs font-semibold text-[#1A2B48] flex items-center gap-1 transition-colors"
                              title="Copy Voucher Code"
                            >
                              {copiedCode === voucher.code ? (
                                <>
                                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                                  <span className="text-emerald-700">Copied</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3.5 h-3.5 text-[#6B7280]" />
                                  <span>Copy</span>
                                </>
                              )}
                            </button>

                            <button
                              onClick={() =>
                                setSelectedVoucherForQR(isQRSelected ? null : voucher.id)
                              }
                              className="px-3.5 py-1.5 bg-[#1A2B48] hover:bg-[#121E33] text-[#C5A059] border border-[#C5A059] rounded-lg text-xs font-bold shadow-xs flex items-center gap-1.5 cursor-pointer transition-all"
                            >
                              <QrCode className="w-3.5 h-3.5" />
                              <span>{isQRSelected ? 'Hide QR' : 'Show QR'}</span>
                            </button>
                          </div>
                        )}

                        {voucher.isUsed && (
                          <span className="text-xs font-bold text-gray-400 bg-gray-100 px-3 py-1 rounded-full self-end sm:self-center">
                            Used on {voucher.redeemedAt}
                          </span>
                        )}
                      </div>

                      {/* Expandable In-Store QR Code & Barcode Display */}
                      <AnimatePresence>
                        {isQRSelected && !voucher.isUsed && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="mt-4 pt-4 border-t border-dashed border-[#E5E1DA] flex flex-col items-center justify-center text-center bg-[#FDFBF7] p-4 rounded-xl"
                          >
                            <span className="text-xs font-bold text-[#1A2B48] mb-1">
                              Present at Counter Scanner or Mobile Pickup
                            </span>
                            <span className="text-[10px] text-[#6B7280] mb-3">
                              Staff will scan this dynamic CHAGEE barcode
                            </span>

                            {/* Stylized QR Code Visual */}
                            <div className="p-3 bg-white border border-[#E5E1DA] rounded-xl shadow-xs mb-3 flex flex-col items-center">
                              <div className="w-36 h-36 bg-[#1A2B48] rounded-lg p-2 flex items-center justify-center">
                                <div className="w-full h-full border-4 border-[#C5A059] rounded flex flex-col items-center justify-center text-center text-white">
                                  <QrCode className="w-20 h-20 text-[#C5A059]" />
                                  <span className="text-[8px] tracking-widest uppercase font-mono mt-1 text-white/80">
                                    {voucher.code}
                                  </span>
                                </div>
                              </div>

                              {/* Barcode line simulation */}
                              <div className="w-44 h-8 mt-3 flex items-center justify-between px-1">
                                {Array.from({ length: 24 }).map((_, i) => (
                                  <div
                                    key={i}
                                    className={`bg-[#1A2B48] h-full ${
                                      i % 3 === 0 ? 'w-1.5' : i % 2 === 0 ? 'w-0.5' : 'w-1'
                                    }`}
                                  />
                                ))}
                              </div>
                              <span className="text-[10px] font-mono tracking-widest font-bold text-[#1A2B48] mt-1">
                                {voucher.code}
                              </span>
                            </div>

                            <button
                              onClick={() => handleUseInStore(voucher.id)}
                              className="px-5 py-2 bg-[#8B1D24] hover:bg-[#73171D] text-white text-xs font-bold rounded-full shadow-md transition-all active:scale-95 cursor-pointer flex items-center gap-1.5"
                            >
                              <Check className="w-4 h-4" />
                              <span>Simulate Staff Scan (Mark as Used)</span>
                            </button>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="bg-white px-6 py-3.5 border-t border-[#E5E1DA] text-center text-[11px] text-[#6B7280] shrink-0">
            Terms & Conditions apply. All vouchers issued by CHAGEE Tea Club.
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
