import React, { useRef, useState, useEffect, useCallback } from 'react';

interface HorizontalScrollContainerProps {
  children: React.ReactNode;
  className?: string;
  showArrows?: boolean;
  arrowSize?: 'sm' | 'md' | 'lg';
  scrollAmount?: number;
}

export const HorizontalScrollContainer: React.FC<HorizontalScrollContainerProps> = ({
  children,
  className = '',
  showArrows = true,
  arrowSize = 'md',
  scrollAmount = 320,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const [isMouseDown, setIsMouseDown] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeftState, setScrollLeftState] = useState(0);

  const checkScroll = useCallback(() => {
    const el = containerRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    setCanScrollLeft(scrollLeft > 8);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 8);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    checkScroll();
    el.addEventListener('scroll', checkScroll, { passive: true });
    window.addEventListener('resize', checkScroll);

    return () => {
      el.removeEventListener('scroll', checkScroll);
      window.removeEventListener('resize', checkScroll);
    };
  }, [checkScroll]);

  // Handle Wheel horizontal scroll redirection
  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const el = containerRef.current;
    if (!el) return;

    // If scrolling mostly vertically and shift isn't held, convert to horizontal scroll if container can scroll
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      if ((e.deltaY > 0 && canScrollRight) || (e.deltaY < 0 && canScrollLeft)) {
        el.scrollBy({ left: e.deltaY * 0.8, behavior: 'smooth' });
      }
    }
  };

  // Mouse Drag to Scroll handlers for desktop mouse
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = containerRef.current;
    if (!el) return;
    // Don't hijack if user clicked an interactive button or input
    const target = e.target as HTMLElement;
    if (target.closest('button') || target.closest('input') || target.closest('a')) {
      return;
    }
    setIsMouseDown(true);
    setStartX(e.pageX - el.offsetLeft);
    setScrollLeftState(el.scrollLeft);
  };

  const handleMouseLeaveOrUp = () => {
    setIsMouseDown(false);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isMouseDown) return;
    const el = containerRef.current;
    if (!el) return;
    e.preventDefault();
    const x = e.pageX - el.offsetLeft;
    const walk = (x - startX) * 1.5; // Scroll speed multiplier
    el.scrollLeft = scrollLeftState - walk;
  };

  const scrollByAmount = (direction: 'left' | 'right') => {
    const el = containerRef.current;
    if (!el) return;
    const distance = direction === 'left' ? -scrollAmount : scrollAmount;
    el.scrollBy({ left: distance, behavior: 'smooth' });
  };

  return (
    <div className="relative group/scroll-wrapper w-full">
      {/* Left Scroll Arrow Button */}
      {showArrows && canScrollLeft && (
        <button
          onClick={() => scrollByAmount('left')}
          className={`absolute left-0 top-1/2 -translate-y-1/2 z-20 bg-[#0a0e14]/90 hover:bg-[#d4af37] text-[#f2ca50] hover:text-[#10141a] border border-[#d4af37]/40 rounded-full shadow-2xl backdrop-blur-md flex items-center justify-center transition-all duration-300 opacity-90 sm:opacity-0 group-hover/scroll-wrapper:opacity-100 ${
            arrowSize === 'sm' ? 'w-8 h-8 -ml-3' : arrowSize === 'lg' ? 'w-11 h-11 -ml-5' : 'w-9 h-9 -ml-4'
          }`}
          aria-label="Scroll left"
        >
          <span className="material-symbols-outlined text-xl">chevron_left</span>
        </button>
      )}

      {/* Right Scroll Arrow Button */}
      {showArrows && canScrollRight && (
        <button
          onClick={() => scrollByAmount('right')}
          className={`absolute right-0 top-1/2 -translate-y-1/2 z-20 bg-[#0a0e14]/90 hover:bg-[#d4af37] text-[#f2ca50] hover:text-[#10141a] border border-[#d4af37]/40 rounded-full shadow-2xl backdrop-blur-md flex items-center justify-center transition-all duration-300 opacity-90 sm:opacity-0 group-hover/scroll-wrapper:opacity-100 ${
            arrowSize === 'sm' ? 'w-8 h-8 -mr-3' : arrowSize === 'lg' ? 'w-11 h-11 -mr-5' : 'w-9 h-9 -mr-4'
          }`}
          aria-label="Scroll right"
        >
          <span className="material-symbols-outlined text-xl">chevron_right</span>
        </button>
      )}

      {/* Scrollable Container */}
      <div
        ref={containerRef}
        onWheel={handleWheel}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseLeaveOrUp}
        onMouseLeave={handleMouseLeaveOrUp}
        onMouseMove={handleMouseMove}
        style={{
          touchAction: 'pan-x pan-y',
          WebkitOverflowScrolling: 'touch',
        }}
        className={`flex overflow-x-auto hide-scrollbar snap-x snap-mandatory scroll-smooth w-full ${
          isMouseDown ? 'cursor-grabbing select-none' : 'cursor-grab'
        } ${className}`}
      >
        {children}
      </div>
    </div>
  );
};
