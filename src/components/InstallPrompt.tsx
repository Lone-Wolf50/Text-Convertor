import React, { useState, useEffect } from 'react';
import { Download, X, Share, MoreVertical, Apple, Smartphone } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function InstallPrompt() {
  const [showPrompt, setShowPrompt] = useState(false);
  const [platform, setPlatform] = useState<'ios' | 'android' | 'other'>('other');
  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(() => {
    // Detect if already installed
    if (window.matchMedia('(display-mode: standalone)').matches) {
      setIsInstalled(true);
      return;
    }

    // Platform detection
    const ua = window.navigator.userAgent.toLowerCase();
    if (/iphone|ipad|ipod/.test(ua)) {
      setPlatform('ios');
    } else if (/android/.test(ua)) {
      setPlatform('android');
    }
  }, []);

  if (isInstalled) return null;

  return (
    <>
      <button
        onClick={() => setShowPrompt(true)}
        className="p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors"
        title="Install Wolf Board"
      >
        <Download className="w-5 h-5" />
      </button>

      <AnimatePresence>
        {showPrompt && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end justify-center sm:items-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setShowPrompt(false)}
          >
            <motion.div
              initial={{ y: 100, scale: 0.9 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: 100, scale: 0.9 }}
              className="w-full max-w-md bg-[#1a1a1a] rounded-3xl overflow-hidden border border-white/10 shadow-2xl"
              onClick={e => e.stopPropagation()}
            >
              <div className="p-6">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-xl font-display font-bold text-white mb-1">Install Wolf Board</h3>
                    <p className="text-white/60 text-sm">Add to home screen for a premium experience</p>
                  </div>
                  <button onClick={() => setShowPrompt(false)} className="p-2 hover:bg-white/5 rounded-full">
                    <X className="w-5 h-5 text-white/40" />
                  </button>
                </div>

                <div className="space-y-6">
                  {platform === 'ios' ? (
                    <div className="space-y-4">
                      <div className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/5">
                        <div className="w-10 h-10 rounded-xl bg-premium-wolf flex items-center justify-center">
                          <Apple className="w-6 h-6 text-black" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium">1. Tap the Share button</p>
                          <p className="text-xs text-white/40 flex items-center gap-1 mt-1">
                            Look for <Share className="w-3 h-3" /> in Safari
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/5">
                        <div className="w-10 h-10 rounded-xl bg-premium-wolf flex items-center justify-center">
                          <div className="w-6 h-6 border-2 border-black rounded flex items-center justify-center text-[10px] font-bold text-black">
                            +
                          </div>
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium">2. Select "Add to Home Screen"</p>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/5">
                        <div className="w-10 h-10 rounded-xl bg-premium-wolf flex items-center justify-center">
                          <Smartphone className="w-6 h-6 text-black" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium">1. Tap the menu icon</p>
                          <p className="text-xs text-white/40 flex items-center gap-1 mt-1">
                            Usually <MoreVertical className="w-3 h-3 rotate-90" /> in browser
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/5">
                        <div className="w-10 h-10 rounded-xl bg-premium-wolf flex items-center justify-center">
                          <Download className="w-6 h-6 text-black" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium">2. Select "Install App" or "Add to Home Screen"</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-8 flex justify-center">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-premium-wolf to-orange-400 p-3 shadow-lg shadow-premium-wolf/20">
                    <img src="https://picsum.photos/seed/wolf/128/128" alt="Wolf Board" className="w-full h-full rounded-lg object-cover" referrerPolicy="no-referrer" />
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
