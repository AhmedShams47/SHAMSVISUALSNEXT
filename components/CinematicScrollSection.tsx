'use client';

import T from '@/components/T';
import CanvasScrubber from '@/components/CanvasScrubber';

/** Personal character reveal using the original 4K frame sequence, not the dragon asset. */
const CinematicScrollSection = () => {

  return (
    <CanvasScrubber
      frameCount={70}
      framePath="/frames/cinematic-4k/frame"
      frameExt="jpg"
      poster="/frames/cinematic-4k/frame-001.jpg"
      scrubHeight="180vh"
      aspectRatio={16 / 9}
      lowEndFrameStep={4}
      loadingText={false}
    >
      {/* ── Depth overlays ───────────────────────────────── */}
      {/* Cool palette — intentionally different from hero (warm purple) */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 20%, hsl(220 40% 3% / 0.75) 100%)',
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(to right, hsl(220 35% 3% / 0.88) 0%, hsl(220 35% 3% / 0.3) 38%, transparent 70%)',
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, hsl(220 35% 3% / 0.55) 0%, transparent 22%, transparent 68%, hsl(220 35% 3% / 0.92) 100%)',
        }}
      />

      {/* ── Editorial text ───────────────────────────────── */}
      <div className="absolute inset-0 flex flex-col justify-end px-8 md:px-16 lg:px-24 pb-20">

        {/* Chapter label */}
        <div className="flex items-center gap-3 mb-6">
          <div className="h-px w-8 bg-sky-400/50" />
          <span className="text-sky-400/70 text-xs font-display tracking-[0.18em] uppercase">
            <T k="v3.motion.kicker"/>
          </span>
        </div>

        {/* Headline */}
        <h2
          className="font-display font-bold leading-tight tracking-tight text-white mb-6"
          style={{ fontSize: 'clamp(2.6rem, 6vw, 6rem)' }}
        >
          <T k="v3.motion.title"/>

        </h2>

        <p className="text-white/90 text-base md:text-lg leading-relaxed max-w-xs">
          <T k="v3.motion.desc"/>
        </p>
      </div>
    </CanvasScrubber>
  );
};

export default CinematicScrollSection;
