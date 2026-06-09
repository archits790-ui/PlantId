import React from 'react';
import { IdentifiedPlant } from '../types/plant';
import { Leaf } from 'lucide-react';

interface PlantInfoProps {
  plant: IdentifiedPlant;
}

export function PlantInfo({ plant }: PlantInfoProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 animate-slide-up">
      <div className="flex items-center gap-3 mb-4">
        <Leaf className="h-6 w-6 text-green-500 animate-spin-slow" />
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white">{plant.name}</h2>
      </div>
      
      <div className="space-y-4">
        <div className="animate-fade-in animation-delay-100">
          <h3 className="text-sm font-semibold text-gray-600 dark:text-gray-400">Scientific Name</h3>
          <p className="text-gray-800 dark:text-gray-200 italic">{plant.scientificName}</p>
        </div>

        <div className="animate-fade-in animation-delay-200">
          <h3 className="text-sm font-semibold text-gray-600 dark:text-gray-400">Common Names</h3>
          <p className="text-gray-800 dark:text-gray-200">{plant.commonNames.join(', ')}</p>
        </div>

        <div className="animate-fade-in animation-delay-300">
          <h3 className="text-sm font-semibold text-gray-600 dark:text-gray-400">Family</h3>
          <p className="text-gray-800 dark:text-gray-200">{plant.family}</p>
        </div>

        <div className="animate-fade-in animation-delay-400">
          <h3 className="text-sm font-semibold text-gray-600 dark:text-gray-400">Description</h3>
          <p className="text-gray-800 dark:text-gray-200">{plant.description}</p>
        </div>

        <div className="animate-fade-in animation-delay-500">
          <h3 className="text-sm font-semibold text-gray-600 dark:text-gray-400">Match Probability</h3>
          <p className="text-gray-800 dark:text-gray-200">{(plant.probability * 100).toFixed(2)}%</p>
        </div>
      </div>
    </div>
  );
}