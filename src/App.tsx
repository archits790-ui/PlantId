import React, { useState } from 'react';
import { ImageUploader } from './components/ImageUploader';
import { CameraCapture } from './components/CameraCapture';
import { PlantInfo } from './components/PlantInfo';
import { ImagePreview } from './components/ImagePreview';
import { LoadingSpinner } from './components/ui/LoadingSpinner';
import { ErrorMessage } from './components/ErrorMessage';
import { ThemeToggle } from './components/ui/ThemeToggle';
import { Logo } from './components/Logo';
import { identifyPlant } from './services/plantIdentification';
import { fileToBase64, validateImageDimensions } from './utils/imageProcessing';
import { IdentifiedPlant } from './types/plant';

export default function App() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [identifiedPlant, setIdentifiedPlant] = useState<IdentifiedPlant | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const processImage = async (imageData: string) => {
    try {
      setIsLoading(true);
      setError(null);
      setIdentifiedPlant(null);

      const isValidDimensions = await validateImageDimensions(imageData);
      if (!isValidDimensions) {
        throw new Error('Image must be at least 224x224 pixels');
      }

      setSelectedImage(imageData);
      const plant = await identifyPlant(imageData);
      setIdentifiedPlant(plant);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to process image');
    } finally {
      setIsLoading(false);
    }
  };

  const handleImageSelect = async (file: File) => {
    const base64Image = await fileToBase64(file);
    await processImage(base64Image);
  };

  const handleCameraCapture = async (imageData: string) => {
    await processImage(imageData);
  };

  if (!import.meta.env.VITE_PLANT_ID_API_KEY) {
    return (
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex items-center justify-center p-4">
        <ErrorMessage message="Please configure your Plant.ID API key in the .env file" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 py-8 px-4 transition-colors">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="flex justify-between items-center">
          <Logo />
          <ThemeToggle />
        </div>

        <div className="text-center animate-fade-in animation-delay-200">
          <h2 className="text-xl text-gray-600 dark:text-gray-400">
            Upload or capture a photo of a plant to identify it
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in animation-delay-300">
          <div className="space-y-4">
            <ImageUploader 
              onImageSelect={handleImageSelect}
              disabled={isLoading}
            />
            <div className="text-center">
              <p className="text-gray-600 dark:text-gray-400">or</p>
            </div>
            <CameraCapture onCapture={handleCameraCapture} />
          </div>

          {selectedImage && (
            <ImagePreview 
              imageUrl={selectedImage}
              alt="Selected plant"
            />
          )}
        </div>

        {isLoading && (
          <LoadingSpinner 
            size="medium"
            message="Analyzing your plant..."
          />
        )}

        {error && <ErrorMessage message={error} />}

        {identifiedPlant && <PlantInfo plant={identifiedPlant} />}
      </div>
    </div>
  );
}