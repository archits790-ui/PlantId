import React from 'react';
import { Loader2 } from 'lucide-react';

interface LoadingSpinnerProps {
  size?: 'small' | 'medium' | 'large';
  message?: string;
}

export function LoadingSpinner({ size = 'medium', message }: LoadingSpinnerProps) {
  const sizeClasses = {
    small: 'h-4 w-4',
    medium: 'h-8 w-8',
    large: 'h-12 w-12'
  };

  return (
    <div className="text-center">
      <Loader2 className={`${sizeClasses[size]} animate-spin mx-auto text-green-500 dark:text-green-400`} />
      {message && <p className="mt-2 text-gray-600 dark:text-gray-400">{message}</p>}
    </div>
  );
}