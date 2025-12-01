import { Overlay } from '@/types';
import { createContext, ReactNode, useContext, useState } from 'react';

type OverlayContextType = {
    overlays: Overlay[];
    addOverlay: (overlay: Overlay) => void;
    updateOverlay: (id: string, updates: Partial<Overlay>) => void;
    deleteOverlay: (id: string) => void;
};

const OverlayContext = createContext<OverlayContextType | undefined>(undefined);

export function OverlayProvider({ children }: { children: ReactNode }) {
    const [overlays, setOverlays] = useState<Overlay[]>([]);

    const addOverlay = (overlay: Overlay) => {
        setOverlays(prev => [...prev, overlay]);
    };

    const updateOverlay = (id: string, updates: Partial<Overlay>) => {
        setOverlays(prev =>
            prev.map(overlay =>
                overlay.id === id ? { ...overlay, ...updates } as Overlay : overlay
            )
        );
    };

    const deleteOverlay = (id: string) => {
        setOverlays(prev => prev.filter(overlay => overlay.id !== id));
    };

    return (
        <OverlayContext.Provider value={{ overlays, addOverlay, updateOverlay, deleteOverlay }}>
            {children}
        </OverlayContext.Provider>
    );
}

export const useOverlay = () => {
    const context = useContext(OverlayContext);
    if (!context) throw new Error('useOverlay must be used within OverlayProvider');
    return context;
};