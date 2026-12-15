import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function initPortfolioAnimations({ prefersReducedMotion }) {
  const progressBar = document.getElementById('scroll-progress-bar');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const cleanups = [];

  function setActiveNav(sectionId) {
    navLinks.forEach((link) => {
      const isMatch = link.getAttribute('data-nav-link') === sectionId;
      link.setAttribute('data-active', isMatch ? 'true' : 'false');
    });
  }

  // Global document scroll progress indicator
  if (progressBar) {
    const progressSt = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate(self) {
        progressBar.style.transform = `scaleX(${self.progress})`;
      },
    });
    cleanups.push(() => progressSt.kill());
  }

  // Active navigation tracking across all sections
  const sectionIds = ['home', 'about', 'skills', 'projects', 'experience', 'education', 'certifications', 'contact'];
  sectionIds.forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top 42%',
      end: 'bottom 42%',
      onEnter: () => setActiveNav(id),
      onEnterBack: () => setActiveNav(id),
    });
    cleanups.push(() => st.kill());
  });

  if (prefersReducedMotion) {
    return () => cleanups.forEach((fn) => fn());
  }

  // Hero staggered typography entrance
  const heroItems = gsap.utils.toArray('.hero-stagger');
  if (heroItems.length) {
    const heroTween = gsap.from(heroItems, {
      y: 26,
      opacity: 0,
      duration: 0.85,
      stagger: 0.1,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: '#home',
        start: 'top 78%',
        once: true,
      },
    });
    cleanups.push(() => {
      heroTween.scrollTrigger?.kill();
      heroTween.kill();
    });
  }

  // Subtle hero portrait parallax
  const parallaxImg = document.querySelector('.hero-parallax-img');
  if (parallaxImg) {
    const parallaxTween = gsap.to(parallaxImg, {
      yPercent: -6,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero-portrait-frame',
        start: 'top bottom',
        end: 'bottom top',
        scrub: 0.6,
      },
    });
    cleanups.push(() => {
      parallaxTween.scrollTrigger?.kill();
      parallaxTween.kill();
    });
  }

  // About image mask reveal
  const revealMask = document.querySelector('.reveal-mask');
  if (revealMask) {
    const maskTween = gsap.from(revealMask, {
      clipPath: 'inset(12% 0% 12% 0% round 12px)',
      opacity: 0.25,
      scale: 0.98,
      duration: 0.9,
      ease: 'power3.out',
      clearProps: 'clipPath,transform,opacity',
      scrollTrigger: {
        trigger: revealMask,
        start: 'top 82%',
        once: true,
      },
    });
    cleanups.push(() => {
      maskTween.scrollTrigger?.kill();
      maskTween.kill();
    });
  }

  // Section heading & text reveals
  gsap.utils.toArray('.section-reveal').forEach((el) => {
    const t = gsap.from(el, {
      y: 22,
      opacity: 0,
      duration: 0.75,
      ease: 'power2.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: el,
        start: 'top 86%',
        once: true,
      },
    });
    cleanups.push(() => {
      t.scrollTrigger?.kill();
      t.kill();
    });
  });

  // Bento & certification staggered entrances
  ['.bento-grid', '.cert-grid'].forEach((selector) => {
    const container = document.querySelector(selector);
    if (!container) return;
    const cards = container.querySelectorAll('.bento-card, .cert-card');
    if (!cards.length) return;
    const t = gsap.from(cards, {
      y: 24,
      opacity: 0,
      duration: 0.7,
      stagger: 0.08,
      ease: 'power2.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: container,
        start: 'top 84%',
        once: true,
      },
    });
    cleanups.push(() => {
      t.scrollTrigger?.kill();
      t.kill();
    });
  });

  // Project cards reveal
  gsap.utils.toArray('.project-card').forEach((card) => {
    const t = gsap.from(card, {
      y: 28,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: card,
        start: 'top 85%',
        once: true,
      },
    });
    cleanups.push(() => {
      t.scrollTrigger?.kill();
      t.kill();
    });
  });

  // Timeline rails draw + timeline card reveals
  gsap.utils.toArray('.timeline-rail').forEach((rail) => {
    const t = gsap.from(rail, {
      scaleY: 0,
      duration: 1,
      ease: 'power2.out',
      clearProps: 'transform',
      scrollTrigger: {
        trigger: rail,
        start: 'top 82%',
        once: true,
      },
    });
    cleanups.push(() => {
      t.scrollTrigger?.kill();
      t.kill();
    });
  });

  gsap.utils.toArray('.timeline-card').forEach((card) => {
    const t = gsap.from(card, {
      x: 18,
      opacity: 0,
      duration: 0.75,
      ease: 'power2.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: card,
        start: 'top 86%',
        once: true,
      },
    });
    cleanups.push(() => {
      t.scrollTrigger?.kill();
      t.kill();
    });
  });

  // Subtle magnetic hover on desktop fine-pointer buttons
  const isFinePointer =
    typeof window.matchMedia === 'function' && window.matchMedia('(pointer: fine)').matches;

  if (isFinePointer) {
    document.querySelectorAll('[data-magnetic]').forEach((btn) => {
      const handleMove = (e) => {
        const rect = btn.getBoundingClientRect();
        const relX = (e.clientX - rect.left - rect.width / 2) * 0.16;
        const relY = (e.clientY - rect.top - rect.height / 2) * 0.16;
        gsap.to(btn, { x: relX, y: relY, duration: 0.25, ease: 'power2.out' });
      };
      const handleLeave = () => {
        gsap.to(btn, { x: 0, y: 0, duration: 0.35, ease: 'power3.out' });
      };
      btn.addEventListener('pointermove', handleMove);
      btn.addEventListener('pointerleave', handleLeave);
      cleanups.push(() => {
        btn.removeEventListener('pointermove', handleMove);
        btn.removeEventListener('pointerleave', handleLeave);
      });
    });
  }

  return () => cleanups.forEach((fn) => fn());
}
