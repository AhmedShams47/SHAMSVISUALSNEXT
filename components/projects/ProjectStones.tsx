'use client';

import { useRef } from 'react';
import { useScroll } from 'framer-motion';
import StonePassage from '@/components/StonePassage';

// Each preview owns its scroll range. The same basalt textures and motion
// curves drive the home reel, the project tour and each case study.
export default function ProjectStones({ index }: { index: number }) {
  const target = useRef<HTMLDivElement>(null);
  const { scrollYProgress: progress } = useScroll({ target, offset: ['start end', 'start start'] });
  const { scrollYProgress: exit } = useScroll({ target, offset: ['start start', 'end start'] });

  return (
    <div ref={target} className="project-stones" aria-hidden="true">
      <StonePassage progress={progress} exit={exit} variant={index + 1} />
    </div>
  );
}
