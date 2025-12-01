import { ImagePickerAsset } from 'expo-image-picker';

interface BaseOverlay {
  id: string; 
  position: {
    x: number; 
    y: number; 
  };
  start_time: number; 
  end_time: number; 
};

export interface TextOverlay extends BaseOverlay {
  type: 'text';
  overlayElement: {
    textString: string;
    color: string; 
  };
};

export interface ImageOverlay extends BaseOverlay {
  type: 'image';
  overlayElement: {
    imageObject: ImagePickerAsset;
  };
};

export interface VideoOverlay extends BaseOverlay {
  type: 'video';
  overlayElement: {
    videoObject: ImagePickerAsset;
  };
};

export type Overlay = TextOverlay | ImageOverlay | VideoOverlay;

export interface OverlayMetadataItem {
  type: 'text' | 'image' | 'video';
  position: {
    x: number;
    y: number;
  };
  start_time: number;
  end_time: number;
  content: string; 
}

export interface SubmissionData {
  video: {
    uri: string;
    fileName: string | null;
    width: number | undefined;
    height: number | undefined;
    duration: number | undefined;
  };
  overlays: OverlayMetadataItem[];
}