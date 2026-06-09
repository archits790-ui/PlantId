import React, { useRef, useCallback } from 'react';
import Webcam from 'react-webcam';
import { Camera } from 'lucide-react';
import { Button } from './ui/Button';

interface CameraCaptureProps {
  onCapture: (imageData: string) => void;
}

export function CameraCapture({ onCapture }: CameraCaptureProps) {
  const webcamRef = useRef<Webcam>(null);
  const [isActive, setIsActive] = React.useState(false);

  const videoConstraints = {
    facingMode: { exact: "environment" },
    width: 720,
    height: 720
  };

  const capture = useCallback(() => {
    const imageSrc = webcamRef.current?.getScreenshot();
    if (imageSrc) {
      onCapture(imageSrc);
      setIsActive(false);
    }
  }, [onCapture]);

  if (!isActive) {
    return (
      <Button onClick={() => setIsActive(true)} icon={Camera}>
        Open Camera
      </Button>
    );
  }

  return (
    <div className="relative">
      <Webcam
        audio={false}
        ref={webcamRef}
        screenshotFormat="image/jpeg"
        videoConstraints={videoConstraints}
        className="rounded-lg"
      />
      <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-4">
        <Button onClick={capture}>
          Capture Photo
        </Button>
        <Button
          onClick={() => setIsActive(false)}
          variant="secondary"
        >
          Cancel
        </Button>
      </div>
    </div>
  );
}