import React, { useState, useRef, useCallback } from 'react';
import { IMAGES } from '../data/grihoData';
import { ArchitecturalImage } from './ArchitecturalImage';

/** Drag / arrow-key before-after comparison (shared by home process section + inner pages) */
export function BeforeAfterSlider({ className = 'h-[300px] sm:h-[460px] lg:h-[600px]' }: { className?: string }) {
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const sliderRef = useRef<HTMLDivElement>(null);

  const updateFromClientX = useCallback((clientX: number) => {
    if (!sliderRef.current) return;
    const rect = sliderRef.current.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setSliderPos(Math.max(4, Math.min(96, raw)));
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSliderPos((prev) => Math.max(4, prev - 4));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSliderPos((prev) => Math.min(96, prev + 4));
    }
  };

  return (
    <div
      ref={sliderRef}
      role="slider"
      tabIndex={0}
      aria-label="Drag or use arrow keys to compare before and after fit-out transformation"
      aria-valuemin={4}
      aria-valuemax={96}
      aria-valuenow={Math.round(sliderPos)}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        setIsDragging(true);
        updateFromClientX(e.clientX);
      }}
      onPointerMove={(e) => isDragging && updateFromClientX(e.clientX)}
      onPointerUp={() => setIsDragging(false)}
      onPointerCancel={() => setIsDragging(false)}
      onKeyDown={handleKeyDown}
      className={`group relative w-full overflow-hidden select-none touch-none cursor-ew-resize bg-[#18181A] ${className}`}
    >
      <ArchitecturalImage
        src={IMAGES.afterLiving}
        alt="Completed interior contracting project with curved plaster arch and custom joinery"
        className="absolute inset-0 w-full h-full object-cover grayscale-[18%] contrast-[1.03] pointer-events-none"
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
      >
        <ArchitecturalImage
          src={IMAGES.beforeSite}
          alt="Interior space during fit-out stage with framing, MEP lines, and raw plaster"
          className="w-full h-full object-cover grayscale-[20%]"
        />
      </div>

      <span className="absolute top-4 left-4 sm:top-6 sm:left-6 z-10 px-3.5 py-1.5 text-sm font-medium text-white bg-[#141416]/65 backdrop-blur-xs pointer-events-none">
        Before
      </span>
      <span className="absolute top-4 right-4 sm:top-6 sm:right-6 z-10 px-3.5 py-1.5 text-sm font-medium text-white bg-[#141416]/65 backdrop-blur-xs pointer-events-none">
        After
      </span>

      <div
        aria-hidden="true"
        style={{ left: `${sliderPos}%` }}
        className="absolute top-0 bottom-0 -translate-x-1/2 w-[2px] bg-white z-20 pointer-events-none"
      >
        <div
          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-9 bg-white text-[#1C1C1E] shadow-lg flex items-center justify-center gap-1.5 transition-transform duration-150 ${
            isDragging ? 'scale-110' : 'group-hover:scale-105'
          }`}
        >
          <span className="w-0 h-0 border-y-[4px] border-y-transparent border-r-[5px] border-r-[#1C1C1E]" />
          <span className="w-0 h-0 border-y-[4px] border-y-transparent border-l-[5px] border-l-[#1C1C1E]" />
        </div>
      </div>
    </div>
  );
}
