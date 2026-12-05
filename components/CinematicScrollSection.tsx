'use client';

import type { ReactNode } from 'react';
import CanvasScrubber from '@/components/CanvasScrubber';

/** Personal character reveal using the original 4K frame sequence, not the dragon asset. */
const CinematicScrollSection = ({ children }: { children: ReactNode }) => {

  return (
    <CanvasScrubber
      className="landing-film"
      frameCount={70}
      framePath="/frames/cinematic-4k/frame"
      frameExt="jpg"
      poster="/frames/cinematic-4k/frame-001.jpg"
      scrubHeight="180vh"
      aspectRatio={16 / 9}
      lowEndFrameStep={4}
      loadingText={false}
    >
      {children}
    </CanvasScrubber>
  );
};

export default CinematicScrollSection;
