import React from 'react';

interface ImagePreviewProps {
  imageUrl: string;
  alt?: string;
}

export function ImagePreview({ imageUrl, alt = 'Preview' }: ImagePreviewProps) {
  return (
    <div className="aspect-square rounded-lg overflow-hidden bg-gray-50 dark:bg-gray-800">
      <img
        src={imageUrl}
        alt={alt}
        className="w-full h-full object-cover"
      />
    </div>
  );
}