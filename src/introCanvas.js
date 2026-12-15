import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import frameUrls from 'virtual:frames-manifest';
import { FrameCache } from './frameCache.js';
import { createCanvasRenderer } from './canvasRenderer.js';

const BASE_SCROLL_VH = 350;
const BASE_FRAME_COUNT = 240;

// Subject stays horizontally centered throughout karann_p-ezgif-split.
const FOCAL_X = 0.5;
const FOCAL_Y = 0.35;
const VIEWPORT_ANCHOR_X = 0.5;
const VIEWPORT_ANCHOR_Y = 0.35;

export function initIntroCanvas({ prefersReducedMotion, onProgressChange }) {
  const canvas = document.getElementById('hero-canvas');
  const section = document.querySelector('.sequence-section');
  const wrapper = document.querySelector('.canvas-wrapper');
  const veil = document.getElementById('intro-transition-veil');
  const skipBtn = document.getElementById('skip-intro-btn');

  if (!canvas || !section || !wrapper || frameUrls.length === 0) {
    onProgressChange?.(1);
    return () => {};
  }

  const renderer = createCanvasRenderer(canvas);
  if (!renderer) {
    onProgressChange?.(1);
    return () => {};
  }

  const totalFrames = frameUrls.length;
  const playhead = { frame: 0 };

  let viewportWidth = 0;
  let viewportHeight = 0;
  let dpr = 1;
  let needsRender = true;
  let canvasCleared = true;
  let lastRenderedIndex = -1;
  let lastRenderedExact = false;
  let rafId = 0;

  const cache = new FrameCache(frameUrls, {
    onFrameReady(readyIndex) {
      const targetIndex = Math.round(playhead.frame);
      if (readyIndex === targetIndex || lastRenderedIndex === -1 || !lastRenderedExact) {
        needsRender = true;
      }
    },
  });

  function drawFrame(drawable, frameIndex) {
    const imgW = drawable.width || drawable.naturalWidth;
    const imgH = drawable.height || drawable.naturalHeight;
    if (!imgW || !imgH || !viewportWidth || !viewportHeight) return;

    const scale = Math.max(viewportWidth / imgW, viewportHeight / imgH);
    const drawW = imgW * scale;
    const drawH = imgH * scale;

    const rawX = viewportWidth * VIEWPORT_ANCHOR_X - drawW * FOCAL_X;
    const rawY = viewportHeight * VIEWPORT_ANCHOR_Y - drawH * FOCAL_Y;

    const offsetX = Math.min(0, Math.max(viewportWidth - drawW, rawX));
    const offsetY = Math.min(0, Math.max(viewportHeight - drawH, rawY));

    renderer.draw(drawable, frameIndex, {
      offsetX,
      offsetY,
      drawW,
      drawH,
      vw: viewportWidth,
      vh: viewportHeight,
      dpr,
    });
  }

  function renderCurrentFrame() {
    const targetIndex = Math.max(0, Math.min(totalFrames - 1, Math.round(playhead.frame)));
    const result = cache.getBestDrawable(targetIndex);
    if (!result) return;

    if (
      !canvasCleared &&
      result.index === lastRenderedIndex &&
      result.exact === lastRenderedExact
    ) {
      if (result.exact) needsRender = false;
      return;
    }

    drawFrame(result.frame, result.index);
    canvasCleared = false;
    lastRenderedIndex = result.index;
    lastRenderedExact = result.exact;

    if (result.exact) {
      needsRender = false;
    }
  }

  function resizeCanvas() {
    const rect = wrapper.getBoundingClientRect();
    const nextW = Math.max(1, Math.round(rect.width || window.innerWidth));
    const nextH = Math.max(1, Math.round(rect.height || window.innerHeight));
    const maxDpr = cache.isLowMemory ? 2 : 3;
    const nextDpr = Math.min(window.devicePixelRatio || 1, maxDpr);

    if (nextW === viewportWidth && nextH === viewportHeight && nextDpr === dpr) {
      return;
    }

    viewportWidth = nextW;
    viewportHeight = nextH;
    dpr = nextDpr;

    canvas.width = Math.round(viewportWidth * dpr);
    canvas.height = Math.round(viewportHeight * dpr);
    renderer.clearGround(viewportWidth, viewportHeight, dpr);

    canvasCleared = true;
    needsRender = true;
    renderCurrentFrame();
  }

  function renderTick() {
    rafId = window.requestAnimationFrame(renderTick);
    if (!needsRender && !canvasCleared) return;
    renderCurrentFrame();
  }

  resizeCanvas();
  cache.start(0);

  let resizeRefreshRaf = 0;
  const resizeObserver = new ResizeObserver(() => {
    resizeCanvas();
    if (resizeRefreshRaf) window.cancelAnimationFrame(resizeRefreshRaf);
    resizeRefreshRaf = window.requestAnimationFrame(() => {
      resizeRefreshRaf = 0;
      ScrollTrigger.refresh();
    });
  });
  resizeObserver.observe(wrapper);

  const scrollVh = Math.round(
    Math.max(240, Math.min(480, (totalFrames / BASE_FRAME_COUNT) * BASE_SCROLL_VH))
  );

  const scrollTriggerTween = gsap.to(playhead, {
    frame: totalFrames - 1,
    ease: 'none',
    scrollTrigger: {
      trigger: section,
      start: 'top top',
      end: () => `+=${Math.round((wrapper.clientHeight || window.innerHeight) * (scrollVh / 100))}`,
      scrub: prefersReducedMotion ? true : 0.45,
      pin: true,
      pinSpacing: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onUpdate(self) {
        const progress = self.progress;
        onProgressChange?.(progress);

        if (veil) {
          const veilOpacity = progress > 0.86 ? Math.min(1, (progress - 0.86) / 0.14) : 0;
          veil.style.opacity = String(veilOpacity);
        }

        if (skipBtn) {
          const hideSkip = progress >= 0.9;
          skipBtn.classList.toggle('opacity-0', hideSkip);
          skipBtn.classList.toggle('pointer-events-none', hideSkip);
          skipBtn.setAttribute('aria-hidden', String(hideSkip));
          skipBtn.tabIndex = hideSkip ? -1 : 0;
        }
      },
    },
    onUpdate() {
      const nextIndex = Math.round(playhead.frame);
      cache.setFocusIndex(nextIndex);
      if (nextIndex !== lastRenderedIndex || !lastRenderedExact) {
        needsRender = true;
      }
    },
  });

  if (skipBtn) {
    skipBtn.addEventListener('click', () => {
      const homeEl = document.getElementById('home');
      if (!homeEl) return;
      const targetY = homeEl.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({
        top: Math.max(0, targetY),
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    });
  }

  rafId = window.requestAnimationFrame(renderTick);

  return () => {
    window.cancelAnimationFrame(rafId);
    if (resizeRefreshRaf) window.cancelAnimationFrame(resizeRefreshRaf);
    resizeObserver.disconnect();
    scrollTriggerTween.scrollTrigger?.kill();
    scrollTriggerTween.kill();
    renderer.destroy();
    cache.destroy();
  };
}
