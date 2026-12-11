import { useEffect, useRef, type RefObject } from 'react';

const TOTAL_FRAMES = 448;
const BASE_PATH = '/frames/';
const CONCURRENCY = 10;
const DAMPING = 14;

type FrameSource = ImageBitmap | HTMLImageElement;

function getFrameUrl(index: number): string {
  const num = String(index + 1).padStart(6, '0');
  return `${BASE_PATH}frame_${num}.jpg`;
}

function buildLoadOrder(): number[] {
  const order: number[] = [];
  const seen = new Uint8Array(TOTAL_FRAMES);

  const push = (idx: number) => {
    if (idx >= 0 && idx < TOTAL_FRAMES && !seen[idx]) {
      seen[idx] = 1;
      order.push(idx);
    }
  };

  push(0);
  for (let step = 32; step >= 2; step >>= 1) {
    for (let i = 0; i < TOTAL_FRAMES; i += step) {
      push(i);
    }
  }
  for (let i = 0; i < TOTAL_FRAMES; i++) {
    push(i);
  }
  return order;
}

interface ScrollFrameCanvasProps {
  className?: string;
  trackRef?: RefObject<HTMLElement | null>;
}

export function ScrollFrameCanvas({ className = '', trackRef }: ScrollFrameCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false, desynchronized: true });
    if (!ctx) return;

    const frames: Array<FrameSource | null> = new Array(TOTAL_FRAMES).fill(null);
    const loadingState = new Uint8Array(TOTAL_FRAMES);

    let width = 0;
    let height = 0;
    let dpr = 1;
    let targetProgress = 0;
    let currentProgress = 0;
    let lastDrawnIndex = -1;
    let rafId = 0;
    let lastTime = 0;
    let disposed = false;

    const computeTargetProgress = (): number => {
      const trackEl = trackRef?.current;
      if (trackEl) {
        const rect = trackEl.getBoundingClientRect();
        const maxTrackScroll = Math.max(1, trackEl.offsetHeight - window.innerHeight);
        const raw = -rect.top / maxTrackScroll;
        return Math.min(1, Math.max(0, raw));
      }
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const raw = window.scrollY / maxScroll;
      return Math.min(1, Math.max(0, raw));
    };

    const findNearestReadyFrame = (index: number): number => {
      if (frames[index]) return index;
      for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
        const forward = index + offset;
        if (forward < TOTAL_FRAMES && frames[forward]) return forward;
        const backward = index - offset;
        if (backward >= 0 && frames[backward]) return backward;
      }
      return -1;
    };

    const drawFrame = (index: number) => {
      if (!width || !height) return;
      const readyIndex = findNearestReadyFrame(index);
      if (readyIndex === -1) return;
      if (readyIndex === lastDrawnIndex && readyIndex === index) return;

      const img = frames[readyIndex];
      if (!img) return;
      const imgW = img instanceof HTMLImageElement ? img.naturalWidth : img.width;
      const imgH = img instanceof HTMLImageElement ? img.naturalHeight : img.height;
      if (!imgW || !imgH) return;

      const scale = Math.max(width / imgW, height / imgH);
      const drawW = imgW * scale;
      const drawH = imgH * scale;
      const dx = (width - drawW) * 0.5;
      const dy = (height - drawH) * 0.5;

      ctx.drawImage(img, dx, dy, drawW, drawH);
      lastDrawnIndex = readyIndex;
    };

    const render = (now: number) => {
      rafId = 0;
      if (disposed) return;

      const dt = lastTime
        ? Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000))
        : 1 / 60;
      lastTime = now;

      const diff = targetProgress - currentProgress;
      if (Math.abs(diff) < 0.00015) {
        currentProgress = targetProgress;
        lastTime = 0;
      } else {
        currentProgress += diff * (1 - Math.exp(-DAMPING * dt));
        rafId = requestAnimationFrame(render);
      }

      const frameIndex = Math.min(
        TOTAL_FRAMES - 1,
        Math.max(0, Math.round(currentProgress * (TOTAL_FRAMES - 1)))
      );
      drawFrame(frameIndex);
    };

    const scheduleRender = () => {
      if (!rafId && !disposed) {
        rafId = requestAnimationFrame(render);
      }
    };

    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      lastDrawnIndex = -1;
      scheduleRender();
    };

    const loadSingleFrame = async (index: number) => {
      if (disposed || loadingState[index] !== 0) return;
      loadingState[index] = 1;

      try {
        let source: FrameSource;
        if (typeof createImageBitmap === 'function') {
          const response = await fetch(getFrameUrl(index), { cache: 'force-cache' });
          if (!response.ok) throw new Error(`HTTP ${response.status}`);
          const blob = await response.blob();
          source = await createImageBitmap(blob);
        } else {
          source = await new Promise<HTMLImageElement>((resolve, reject) => {
            const image = new Image();
            image.decoding = 'async';
            image.onload = () => resolve(image);
            image.onerror = reject;
            image.src = getFrameUrl(index);
          });
        }

        if (disposed) {
          if ('close' in source && typeof source.close === 'function') {
            source.close();
          }
          return;
        }

        frames[index] = source;
        loadingState[index] = 2;

        const activeIndex = Math.min(
          TOTAL_FRAMES - 1,
          Math.max(0, Math.round(currentProgress * (TOTAL_FRAMES - 1)))
        );
        if (index === activeIndex || lastDrawnIndex === -1) {
          lastDrawnIndex = -1;
          scheduleRender();
        }
      } catch {
        loadingState[index] = 3;
      }
    };

    const preloadAllFrames = async () => {
      await loadSingleFrame(0);
      const queue = buildLoadOrder();
      let cursor = 0;

      const worker = async () => {
        while (!disposed && cursor < queue.length) {
          const index = queue[cursor++];
          if (loadingState[index] === 0) {
            await loadSingleFrame(index);
          }
        }
      };

      const workers: Promise<void>[] = [];
      for (let i = 0; i < CONCURRENCY; i++) {
        workers.push(worker());
      }
      await Promise.all(workers);
    };

    const handleScroll = () => {
      targetProgress = computeTargetProgress();
      scheduleRender();
    };

    const resizeObserver = new ResizeObserver(resizeCanvas);
    resizeObserver.observe(canvas);

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', resizeCanvas, { passive: true });

    targetProgress = computeTargetProgress();
    currentProgress = targetProgress;
    resizeCanvas();
    void preloadAllFrames();

    return () => {
      disposed = true;
      resizeObserver.disconnect();
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', resizeCanvas);
      if (rafId) {
        cancelAnimationFrame(rafId);
      }
      for (const frame of frames) {
        if (frame && 'close' in frame && typeof frame.close === 'function') {
          frame.close();
        }
      }
    };
  }, [trackRef]);

  return <canvas ref={canvasRef} className={`block w-full h-full ${className}`} />;
}
