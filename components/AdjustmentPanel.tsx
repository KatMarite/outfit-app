/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';
import { ImageIcon } from './icons';

interface BackgroundPickerProps {
  onBackgroundChange: (prompt: string) => void;
  isLoading: boolean;
  backgroundOptions: { name: string; prompt: string }[];
}

const BackgroundPicker: React.FC<BackgroundPickerProps> = ({ onBackgroundChange, isLoading, backgroundOptions }) => {
  return (
    <div className="pt-6 border-t border-gray-400/50">
      <h2 className="text-xl font-serif tracking-wider text-gray-800 mb-3">Change Background</h2>
      <div className="grid grid-cols-2 gap-2">
        {backgroundOptions.map((option) => (
          <button
            key={option.name}
            onClick={() => onBackgroundChange(option.prompt)}
            disabled={isLoading}
            className="w-full text-center bg-white border border-gray-300 text-gray-700 font-semibold py-2 px-3 rounded-md transition-all duration-200 ease-in-out hover:bg-gray-100 hover:border-gray-400 active:scale-95 text-sm disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-gray-100 flex items-center justify-center gap-2"
          >
            <ImageIcon className="w-4 h-4" />
            <span>{option.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default BackgroundPicker;