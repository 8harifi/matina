import React, { Suspense, lazy } from 'react';
import { useDeviceTier } from '../../hooks/useDeviceTier';
import type { AmethystSilkCanvasProps } from './AmethystSilkCanvas';

const LazyAmethystSilkCanvas = lazy(() => import('./AmethystSilkCanvas'));

export const AmethystSilkAura: React.FC<AmethystSilkCanvasProps> = (props) => {
  const { allowAmbientCanvas } = useDeviceTier();
  if (!allowAmbientCanvas) return null;

  return (
    <Suspense fallback={null}>
      <LazyAmethystSilkCanvas {...props} />
    </Suspense>
  );
};
