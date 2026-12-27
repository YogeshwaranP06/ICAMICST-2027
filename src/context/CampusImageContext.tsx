import React, { createContext, useContext, useState } from 'react';
import defaultCampusImg from '../assets/images/srm_trp_campus_real.jpg';

export type OverlayStyle = 'default' | 'subtle' | 'none';

interface CampusImageContextType {
  campusImage: string;
  isCustomImage: boolean;
  overlayStyle: OverlayStyle;
}

const STORAGE_KEY_IMG = 'icamicst_custom_campus_image';
const STORAGE_KEY_OVERLAY = 'icamicst_campus_overlay_style';

const CampusImageContext = createContext<CampusImageContextType | undefined>(undefined);

export const CampusImageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [campusImage] = useState<string>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_IMG);
      // Only allow safe raster image data URLs (reject svg+xml)
      if (saved && /^data:image\/(png|jpe?g|webp|gif);base64,/i.test(saved)) {
        return saved;
      }
      return defaultCampusImg;
    } catch {
      return defaultCampusImg;
    }
  });

  const [overlayStyle] = useState<OverlayStyle>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_OVERLAY) as OverlayStyle;
      return saved === 'default' || saved === 'subtle' || saved === 'none' ? saved : 'default';
    } catch {
      return 'default';
    }
  });

  const isCustomImage = campusImage !== defaultCampusImg;

  return (
    <CampusImageContext.Provider
      value={{
        campusImage,
        isCustomImage,
        overlayStyle,
      }}
    >
      {children}
    </CampusImageContext.Provider>
  );
};

export const useCampusImage = (): CampusImageContextType => {
  const context = useContext(CampusImageContext);
  if (!context) {
    throw new Error('useCampusImage must be used within a CampusImageProvider');
  }
  return context;
};
