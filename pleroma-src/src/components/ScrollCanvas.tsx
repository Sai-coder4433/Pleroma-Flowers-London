import React, { useEffect, useRef, useState } from 'react';

const TOTAL_FRAMES = 240;

export const ScrollCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [loadedCount, setLoadedCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const currentFrameRef = useRef(0);
  const dirtyRef = useRef(true);

  useEffect(() => {
    const images: HTMLImageElement[] = new Array(TOTAL_FRAMES);
    let loaded = 0;

    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new Image();
      const numStr = String(i + 1).padStart(6, '0');
      img.src = `/frames/frame_${numStr}.png`;
      img.onload = () => {
        images[i] = img;
        loaded++;
        setLoadedCount(loaded);
        if (loaded === TOTAL_FRAMES) {
          setIsLoading(false);
        }
      };
      img.onerror = () => {
        loaded++;
        setLoadedCount(loaded);
        if (loaded === TOTAL_FRAMES) {
          setIsLoading(false);
        }
      };
    }
    imagesRef.current = images;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;

    const resize = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const img = imagesRef.current[currentFrameRef.current] || imagesRef.current[0];
      if (img && img.naturalWidth) {
        const scale = Math.max(vw / img.naturalWidth, vh / img.naturalHeight);
        canvas.width = Math.round(img.naturalWidth * scale);
        canvas.height = Math.round(img.naturalHeight * scale);
      } else {
        canvas.width = vw;
        canvas.height = vh;
      }
      dirtyRef.current = true;
    };

    const draw = () => {
      const scrollY = window.scrollY;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.max(0, Math.min(1, scrollY / maxScroll));
      const targetFrame = Math.min(TOTAL_FRAMES - 1, Math.floor(progress * (TOTAL_FRAMES - 1)));

      if (targetFrame !== currentFrameRef.current || dirtyRef.current) {
        currentFrameRef.current = targetFrame;
        const img = imagesRef.current[targetFrame];
        if (img && img.complete) {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        }
        dirtyRef.current = false;
      }
      animId = requestAnimationFrame(draw);
    };

    window.addEventListener('resize', resize);
    window.addEventListener('scroll', () => { dirtyRef.current = true; }, { passive: true });

    resize();
    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <>
      {isLoading && (
        <div className="fixed inset-0 bg-black z-[100] flex flex-col items-center justify-center transition-opacity duration-700">
          <div className="flex gap-2 mb-4">
            <span className="w-3 h-3 rounded-full bg-[#A3B575] animate-ping" />
            <span className="w-3 h-3 rounded-full bg-[#DDE5C9] animate-ping [animation-delay:0.2s]" />
            <span className="w-3 h-3 rounded-full bg-white animate-ping [animation-delay:0.4s]" />
          </div>
          <p className="text-xs font-modern tracking-widest text-[#DDE5C9] uppercase mb-2 font-semibold">
            Loading Futuristic Flower Animation ({Math.round((loadedCount / TOTAL_FRAMES) * 100)}%)
          </p>
          <div className="w-56 h-1.5 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#8A9A5B] via-[#A3B575] to-[#DDE5C9] transition-all duration-150"
              style={{ width: `${(loadedCount / TOTAL_FRAMES) * 100}%` }}
            />
          </div>
        </div>
      )}

      {/* 100% Full Opacity Fixed Background Canvas */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden flex items-center justify-center bg-black">
        <canvas ref={canvasRef} className="w-full h-full object-cover opacity-100 filter brightness-110 contrast-105" />
      </div>
    </>
  );
};
