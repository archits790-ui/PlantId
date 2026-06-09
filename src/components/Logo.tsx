import React from 'react';
import { Sprout } from 'lucide-react';

export function Logo() {
  return (
    <div className="flex items-center gap-2 animate-fade-in">
      <Sprout className="h-8 w-8 text-green-500 animate-grow-bounce" />
      <span className="text-2xl font-bold bg-gradient-to-r from-green-500 to-emerald-600 bg-clip-text text-transparent animate-slide-in">
        PlantID
      </span>
    </div>
  );
}