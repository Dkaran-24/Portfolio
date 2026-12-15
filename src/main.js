import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowDownRight,
  ArrowUp,
  ArrowUpRight,
  BarChart3,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  ChevronsDown,
  Code2,
  Compass,
  Copy,
  Database,
  ExternalLink,
  FileText,
  GitBranch,
  LayoutDashboard,
  LineChart,
  Mail,
  MapPin,
  Maximize2,
  Menu,
  MonitorDot,
  Phone,
  PieChart,
  SearchCode,
  Send,
  Sparkles,
  Trophy,
  Workflow,
  X,
  createIcons,
} from 'lucide';
import { renderPortfolioMarkup } from './renderPortfolio.js';
import { initIntroCanvas } from './introCanvas.js';
import { initPortfolioAnimations } from './animations.js';
import { initUiInteractions } from './uiInteractions.js';
import './style.css';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });
gsap.ticker.lagSmoothing(0);

const LUCIDE_ICONS = {
  ArrowDownRight,
  ArrowUp,
  ArrowUpRight,
  BarChart3,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  ChevronsDown,
  Code2,
  Compass,
  Copy,
  Database,
  ExternalLink,
  FileText,
  GitBranch,
  LayoutDashboard,
  LineChart,
  Mail,
  MapPin,
  Maximize2,
  Menu,
  MonitorDot,
  Phone,
  PieChart,
  SearchCode,
  Send,
  Sparkles,
  Trophy,
  Workflow,
  X,
};

function bootstrapPortfolio() {
  const root = document.getElementById('app');
  if (!root) return;

  root.innerHTML = renderPortfolioMarkup();

  createIcons({
    icons: LUCIDE_ICONS,
    attrs: {
      'stroke-width': 1.75,
      'aria-hidden': 'true',
    },
  });

  const prefersReducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const header = document.getElementById('site-header');
  const bgVideo = document.getElementById('ambient-bg-video');

  let currentIntroProgress = 0;

  function syncAmbientVideo(introProgress = currentIntroProgress) {
    currentIntroProgress = introProgress;
    if (!bgVideo) return;
    if (prefersReducedMotion) {
      if (!bgVideo.paused) bgVideo.pause();
      return;
    }
    const homeEl = document.getElementById('home');
    const shouldPlay =
      currentIntroProgress >= 0.85 || (homeEl && homeEl.getBoundingClientRect().top <= window.innerHeight);
    if (shouldPlay) {
      if (bgVideo.paused) bgVideo.play().catch(() => {});
    } else if (!bgVideo.paused) {
      // Pause ambient background video while opaque fullscreen intro canvas owns the viewport.
      bgVideo.pause();
    }
  }

  if (bgVideo && prefersReducedMotion) {
    bgVideo.pause();
  }

  const destroyIntro = initIntroCanvas({
    prefersReducedMotion,
    onProgressChange: syncAmbientVideo,
  });

  const destroyAnimations = initPortfolioAnimations({ prefersReducedMotion });
  initUiInteractions({ prefersReducedMotion });

  const handleHeaderScrollState = () => {
    if (header) {
      header.classList.toggle('is-scrolled', window.scrollY > 40);
    }
    syncAmbientVideo();
  };
  window.addEventListener('scroll', handleHeaderScrollState, { passive: true });
  handleHeaderScrollState();

  const motionQuery =
    typeof window.matchMedia === 'function'
      ? window.matchMedia('(prefers-reduced-motion: reduce)')
      : null;
  const handleMotionChange = () => window.location.reload();
  motionQuery?.addEventListener?.('change', handleMotionChange);

  window.addEventListener('beforeunload', () => {
    window.removeEventListener('scroll', handleHeaderScrollState);
    motionQuery?.removeEventListener?.('change', handleMotionChange);
    destroyAnimations();
    destroyIntro();
  });
}

bootstrapPortfolio();
