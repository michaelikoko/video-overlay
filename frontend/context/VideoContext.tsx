import { createContext, useContext, useState, ReactNode } from 'react';
import { ImagePickerAsset } from 'expo-image-picker';

type VideoContextType = {
  video: ImagePickerAsset | undefined;
  setVideo: (video: ImagePickerAsset | undefined) => void;
  videoDuration: number; 
};

const VideoContext = createContext<VideoContextType | undefined>(undefined);

type VideoProviderProps = {
  children: ReactNode;
};

export function VideoProvider({ children }: VideoProviderProps) {
  const [video, setVideo] = useState<ImagePickerAsset | undefined>(undefined);

  const videoDuration = video?.duration || 0;

  return (
    <VideoContext.Provider value={{ video, setVideo, videoDuration }}>
      {children}
    </VideoContext.Provider>
  );
}

export const useVideo = () => {
  const context = useContext(VideoContext);
  if (!context) {
    throw new Error('useVideo must be used within VideoProvider');
  }
  return context;
};