import React from 'react';
import { motion } from 'framer-motion';
import { BRAND } from '../constants';
import { ShoppingBag, BookOpen } from 'lucide-react';
import { OptimizedImage } from './OptimizedImage';

interface LandingPageProps {
  onSelectMode: (mode: 'view' | 'delivery') => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onSelectMode }) => {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-coffee-900 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 opacity-40">
        <OptimizedImage
          src="https://static.wixstatic.com/media/1f17f3_c92de6441e58429eadaf5623d7a1aac4~mv2.jpeg"
          alt="Background"
          className="w-full h-full object-cover"
          priority={true}
          width={1200}
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-coffee-900/80 via-coffee-900/60 to-coffee-900/90"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center px-6 w-full max-w-lg text-center">
        
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <img src={BRAND.logoWhite} alt="Sabores do Interior" className="w-64 md:w-80 mx-auto drop-shadow-2xl" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="w-full space-y-4"
        >
          <button
            onClick={() => onSelectMode('view')}
            className="group w-full bg-transparent border border-sepia-200/30 hover:bg-sepia-100/10 text-sepia-100 py-5 px-6 rounded-xl transition-all duration-300 flex items-center justify-between"
          >
            <div className="flex items-center gap-4">
              <div className="p-3 bg-white/5 rounded-full group-hover:bg-gold-500/20 transition-colors">
                <BookOpen size={24} className="text-gold-500" />
              </div>
              <div className="text-left">
                <span className="block font-playfair font-bold text-xl leading-none mb-1">Cardápio Online</span>
                <span className="block font-montserrat text-xs text-gray-400 uppercase tracking-wide">Apenas visualização</span>
              </div>
            </div>
            <div className="text-gold-500 opacity-0 group-hover:opacity-100 transform translate-x-[-10px] group-hover:translate-x-0 transition-all">
              →
            </div>
          </button>

          <button
            onClick={() => onSelectMode('delivery')}
            className="group w-full bg-gold-600 hover:bg-gold-500 text-coffee-900 py-5 px-6 rounded-xl shadow-lg hover:shadow-gold-500/20 hover:-translate-y-1 transition-all duration-300 flex items-center justify-between relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
            
            <div className="relative z-10 flex items-center gap-4">
              <div className="p-3 bg-coffee-900/10 rounded-full">
                <ShoppingBag size={24} className="text-coffee-900" />
              </div>
              <div className="text-left">
                <span className="block font-playfair font-bold text-xl leading-none mb-1">Cardápio Delivery</span>
                <span className="block font-montserrat text-xs text-coffee-800/70 font-bold uppercase tracking-wide">Faça seu pedido agora</span>
              </div>
            </div>
            <div className="relative z-10 text-coffee-900 font-bold">
              →
            </div>
          </button>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="mt-12 text-white/30 text-xs font-montserrat uppercase tracking-widest"
        >
          Uma experiência rústica e gourmet
        </motion.p>
      </div>
    </div>
  );
};