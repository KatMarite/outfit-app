/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState } from 'react';
import { OutfitLayer } from '../types';
import { Trash2Icon, PaletteIcon } from './icons';
import { AnimatePresence, motion } from 'framer-motion';

interface OutfitStackProps {
  outfitHistory: OutfitLayer[];
  onRemoveLastGarment: () => void;
  onColorChange: (color: string) => Promise<void>;
  isLoading: boolean;
}

const COLORS = ['#ef4444', '#3b82f6', '#22c55e', '#f97316', '#eab308', '#a855f7', '#ec4899', '#1f2937'];
const COLOR_NAMES = ['Red', 'Blue', 'Green', 'Orange', 'Yellow', 'Purple', 'Pink', 'Black'];

const OutfitStack: React.FC<OutfitStackProps> = ({ outfitHistory, onRemoveLastGarment, onColorChange, isLoading }) => {
  const [activeColorPicker, setActiveColorPicker] = useState<number | null>(null);
  
  return (
    <div className="flex flex-col">
      <h2 className="text-xl font-serif tracking-wider text-gray-800 border-b border-gray-400/50 pb-2 mb-3">Outfit Stack</h2>
      <div className="space-y-2">
        {outfitHistory.map((layer, index) => (
          <div
            key={layer.garment?.id || 'base'}
            className="flex items-center justify-between bg-white/50 p-2 rounded-lg animate-fade-in border border-gray-200/80"
          >
            <div className="flex items-center overflow-hidden">
                <span className="flex-shrink-0 flex items-center justify-center w-6 h-6 mr-3 text-xs font-bold text-gray-600 bg-gray-200 rounded-full">
                  {index + 1}
                </span>
                {layer.garment && (
                    <img src={layer.garment.url} alt={layer.garment.name} className="flex-shrink-0 w-12 h-12 object-cover rounded-md mr-3" />
                )}
                <span className="font-semibold text-gray-800 truncate" title={layer.garment?.name}>
                  {layer.garment ? layer.garment.name : 'Base Model'}
                </span>
            </div>
            {index > 0 && index === outfitHistory.length - 1 && (
              <div className="flex items-center gap-1">
                <div className="relative">
                  <button
                    onClick={() => setActiveColorPicker(activeColorPicker === index ? null : index)}
                    disabled={isLoading}
                    className="flex-shrink-0 text-gray-500 hover:text-indigo-600 transition-colors p-2 rounded-md hover:bg-indigo-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    aria-label="Change garment color"
                  >
                    <PaletteIcon className="w-5 h-5" />
                  </button>
                  <AnimatePresence>
                    {activeColorPicker === index && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        transition={{ duration: 0.15, ease: 'easeOut' }}
                        className="absolute bottom-full right-0 mb-2 w-56 bg-white/90 backdrop-blur-lg rounded-xl p-3 border border-gray-200/80 shadow-xl z-10"
                      >
                        <p className="text-sm font-semibold text-gray-700 px-1 pb-2">Change Color</p>
                        <div className="grid grid-cols-4 gap-2">
                          {COLORS.map((color, colorIndex) => (
                            <button
                              key={color}
                              onClick={async () => {
                                setActiveColorPicker(null);
                                await onColorChange(COLOR_NAMES[colorIndex]);
                              }}
                              className="w-10 h-10 rounded-full border-2 border-white/50 shadow-md transition-transform hover:scale-110 active:scale-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                              style={{ backgroundColor: color }}
                              aria-label={`Change color to ${COLOR_NAMES[colorIndex]}`}
                            />
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
                <button
                  onClick={onRemoveLastGarment}
                  className="flex-shrink-0 text-gray-500 hover:text-red-600 transition-colors p-2 rounded-md hover:bg-red-50"
                  aria-label={`Remove ${layer.garment?.name}`}
                >
                  <Trash2Icon className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>
        ))}
        {outfitHistory.length === 1 && (
            <p className="text-center text-sm text-gray-500 pt-4">Your stacked items will appear here. Select an item from the wardrobe below.</p>
        )}
      </div>
    </div>
  );
};

export default OutfitStack;