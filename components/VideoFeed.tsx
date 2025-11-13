
import React, { useRef, useEffect, useState } from 'react';
import { CameraIcon, StopIcon } from './Icons';

interface VideoFeedProps {
    isActive: boolean;
    onToggle: () => void;
}

const VideoFeed: React.FC<VideoFeedProps> = ({ isActive, onToggle }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let stream: MediaStream | null = null;
    
    const startCamera = async () => {
      try {
        setError(null);
        stream = await navigator.mediaDevices.getUserMedia({ video: true });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (err) {
        console.error("Error accessing camera:", err);
        setError("Could not access camera. Please check permissions.");
      }
    };

    const stopCamera = () => {
        if (videoRef.current && videoRef.current.srcObject) {
            const mediaStream = videoRef.current.srcObject as MediaStream;
            mediaStream.getTracks().forEach(track => track.stop());
            videoRef.current.srcObject = null;
        }
    };

    if (isActive) {
      startCamera();
    } else {
      stopCamera();
    }

    return () => {
      stopCamera();
    };
  }, [isActive]);

  return (
    <div className="bg-surface rounded-lg shadow-lg p-6 flex flex-col h-full">
        <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold flex items-center">
                <CameraIcon />
                <span className="ml-2">Camera Feed</span>
            </h2>
            <button onClick={onToggle} className={`p-2 rounded-full transition-colors ${isActive ? 'bg-love hover:bg-rose' : 'bg-pine hover:bg-green-400'}`}>
                {isActive ? <StopIcon /> : <CameraIcon />}
            </button>
        </div>
      <div className="flex-grow bg-base rounded-md overflow-hidden flex items-center justify-center">
        {error && <p className="text-rose text-center p-4">{error}</p>}
        <video 
          ref={videoRef} 
          autoPlay 
          playsInline
          muted
          className={`w-full h-full object-cover transition-opacity duration-300 ${isActive && !error ? 'opacity-100' : 'opacity-0'}`}
        />
        {!isActive && !error && (
            <div className="absolute text-muted flex flex-col items-center">
                <CameraIcon />
                <p className="mt-2">Camera is off</p>
            </div>
        )}
      </div>
    </div>
  );
};

export default VideoFeed;
