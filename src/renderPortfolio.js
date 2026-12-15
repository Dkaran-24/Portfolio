import { portfolioData } from './data/portfolioData.js';
import { LINKEDIN_ICON_SVG, GITHUB_ICON_SVG, getOrgBadge } from './brandIcons.js';

const NAV_ITEMS = [
  { id: 'home', label: 'HOME' },
  { id: 'about', label: 'ABOUT' },
  { id: 'skills', label: 'SKILLS' },
  { id: 'projects', label: 'PROJECTS' },
  { id: 'experience', label: 'EXPERIENCE' },
  { id: 'education', label: 'EDUCATION' },
  { id: 'certifications', label: 'CERTIFICATIONS' },
  { id: 'contact', label: 'CONTACT' },
];

function renderNavLinks(isMobile = false) {
  if (isMobile) {
    return NAV_ITEMS.map(
      (item, idx) => `
      <a
        href="#${item.id}"
        data-mobile-nav="${item.id}"
        class="mobile-nav-link flex items-center justify-between py-4 border-b border-primary/20 text-warm-ivory hover:text-primary transition-colors"
      >
        <div class="flex items-center gap-4">
          <span class="text-[11px] font-semibold tracking-[0.2em] text-primary tabular-nums">0${idx + 1}</span>
          <span class="font-headline text-[26px] tracking-[0.04em]">${item.label}</span>
        </div>
        <i data-lucide="arrow-up-right" class="w-5 h-5 text-primary/80"></i>
      </a>`
    ).join('');
  }

  return NAV_ITEMS.map(
    (item) => `
    <a
      href="#${item.id}"
      data-nav-link="${item.id}"
      data-active="${item.id === 'home' ? 'true' : 'false'}"
      class="nav-link relative py-1.5 text-[11px] font-semibold tracking-[0.18em] uppercase text-warm-ivory/90 hover:text-primary transition-colors whitespace-nowrap"
    >
      <span>${item.label}</span>
      <span class="nav-link-underline absolute left-0 right-0 -bottom-0.5 h-px bg-primary scale-x-0 opacity-0"></span>
    </a>`
  ).join('');
}

function renderProjects() {
  return portfolioData.projects
    .map((project, index) => {
      const isReversed = index % 2 === 1;
      const mediaOrder = isReversed ? 'lg:order-2' : '';
      const textOrder = isReversed ? 'lg:order-1' : '';
      const hasGallery = project.images.length > 1;

      const toolsMarkup = project.tools
        .map(
          (tool) => `
          <span class="px-3 py-1 rounded-full border border-outline/80 text-[10px] font-medium tracking-[0.15em] uppercase text-warm-ivory">
            ${tool}
          </span>`
        )
        .join('');

      const galleryControls = hasGallery
        ? `
        <div class="absolute bottom-3 left-3 z-10 flex items-center gap-1.5 px-2.5 py-1.5 rounded-sm bg-surface/90 border border-primary/35 backdrop-blur-sm">
          <button
            type="button"
            data-gallery-prev="${project.id}"
            aria-label="Previous screenshot for ${project.title}"
            class="text-warm-ivory hover:text-primary transition-colors p-0.5"
          >
            <i data-lucide="chevron-left" class="w-3.5 h-3.5"></i>
          </button>
          <span data-gallery-counter="${project.id}" class="text-[10px] font-semibold tracking-[0.14em] text-warm-ivory tabular-nums px-1">
            1 / ${project.images.length}
          </span>
          <button
            type="button"
            data-gallery-next="${project.id}"
            aria-label="Next screenshot for ${project.title}"
            class="text-warm-ivory hover:text-primary transition-colors p-0.5"
          >
            <i data-lucide="chevron-right" class="w-3.5 h-3.5"></i>
          </button>
        </div>`
        : '';

      const githubButton = project.githubUrl
        ? `
        <a
          href="${project.githubUrl}"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-2 border border-primary/60 text-warm-ivory px-4 py-3 rounded-sm text-[11px] font-semibold tracking-[0.16em] uppercase hover:border-primary hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary whitespace-nowrap"
        >
          ${GITHUB_ICON_SVG}
          <span>GitHub</span>
        </a>`
        : '';

      const secondaryLink = project.secondaryLinkedinUrl
        ? `
        <a
          href="${project.secondaryLinkedinUrl}"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.16em] uppercase text-on-surface-muted hover:text-primary transition-colors px-1 py-1 whitespace-nowrap"
        >
          <span>Project Slides Post</span>
          <i data-lucide="external-link" class="w-3.5 h-3.5 text-primary"></i>
        </a>`
        : '';

      return `
      <article class="project-card luxury-card group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center rounded-xl p-6 lg:p-8">
        <div class="lg:col-span-6 ${mediaOrder} relative overflow-hidden rounded-lg border border-primary/25 bg-[#120f0d] aspect-video">
          <img
            src="${project.images[0]}"
            alt="${project.title} screenshot"
            data-project-img="${project.id}"
            class="w-full h-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.02]"
            loading="lazy"
            decoding="async"
          />
          ${galleryControls}
          <button
            type="button"
            data-preview-project="${project.id}"
            aria-label="Open fullscreen image for ${project.title}"
            class="absolute bottom-3 right-3 z-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-surface/90 border border-primary/35 text-[10px] font-semibold tracking-[0.15em] uppercase text-warm-ivory hover:border-primary hover:text-primary transition-colors backdrop-blur-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <i data-lucide="maximize-2" class="w-3.5 h-3.5 text-primary"></i>
            <span>Fullscreen</span>
          </button>
        </div>

        <div class="lg:col-span-6 ${textOrder} flex flex-col gap-5">
          <div class="flex items-center justify-between gap-2 border-b border-primary/15 pb-3">
            <span class="text-[11px] font-semibold tracking-[0.18em] uppercase text-primary">${project.number}</span>
            <span class="text-[10px] tracking-[0.15em] uppercase text-on-surface-muted">${
              hasGallery ? `${project.images.length} Screenshots` : 'Verified Screenshot'
            }</span>
          </div>
          <h3 class="font-headline text-[30px] leading-[36px] tracking-[-0.25px] font-medium text-warm-ivory">
            ${project.title}
          </h3>
          <p class="text-[15px] leading-[24px] text-on-surface-muted">
            ${project.summary}
          </p>
          <div class="flex flex-wrap gap-2">${toolsMarkup}</div>
          <div class="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="${project.linkedinUrl}"
              target="_blank"
              rel="noopener noreferrer"
              data-magnetic
              class="inline-flex items-center gap-2.5 bg-primary text-on-primary px-5 py-3 rounded-sm text-[12px] font-semibold tracking-[0.15em] uppercase transition-colors hover:bg-warm-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary whitespace-nowrap"
            >
              ${LINKEDIN_ICON_SVG}
              <span>View on LinkedIn</span>
            </a>
            ${githubButton}
            ${secondaryLink}
          </div>
        </div>
      </article>`;
    })
    .join('');
}

export function renderPortfolioMarkup() {
  const {
    profile,
    assets,
    focusAreas,
    skillGroups,
    professionalSkills,
    experience,
    education,
    certifications,
    achievements,
  } = portfolioData;

  const focusMarkup = focusAreas
    .map(
      (item) => `
      <div class="flex items-center gap-3 min-w-0 rounded-md border border-primary/15 bg-surface/50 px-4 py-3">
        <i data-lucide="${item.icon}" class="w-4 h-4 text-primary shrink-0"></i>
        <span class="text-[14px] leading-[22px] text-warm-ivory">${item.label}</span>
      </div>`
    )
    .join('');

  const skillCardsMarkup = skillGroups
    .map((group) => {
      const list = group.items
        .map(
          (item) => `
          <li class="flex items-center justify-between text-[15px] leading-[24px] ${
            item.note ? 'text-on-surface-muted' : 'text-warm-ivory'
          }">
            <span>${item.name}</span>
            ${
              item.note
                ? `<span class="text-[10px] tracking-[0.14em] uppercase border border-primary/30 px-2 py-0.5 rounded-full text-on-surface-muted">${item.note}</span>`
                : ''
            }
          </li>`
        )
        .join('');

      return `
      <article class="bento-card luxury-card h-full rounded-xl p-6 flex flex-col gap-5">
        <header class="flex items-center justify-between border-b border-primary/20 pb-3">
          <span class="text-[11px] font-semibold tracking-[0.18em] uppercase text-warm-ivory">${group.title}</span>
          <i data-lucide="${group.icon}" class="w-4 h-4 text-primary"></i>
        </header>
        <ul class="flex flex-col gap-3">${list}</ul>
      </article>`;
    })
    .join('');

  const profSkillsMarkup = professionalSkills
    .map(
      (skill) => `
      <div class="flex flex-col gap-1.5">
        <span class="font-headline text-[22px] leading-[28px] font-semibold text-warm-ivory">${skill.name}</span>
        <span class="text-[13px] leading-[20px] text-on-surface-muted">${skill.summary}</span>
      </div>`
    )
    .join('');

  const expMarkup = experience
    .map(
      (exp) => `
      <article class="timeline-card luxury-card relative rounded-xl p-6 lg:p-8 flex flex-col gap-4">
        <span class="absolute -left-[41px] top-8 w-4 h-4 rounded-full bg-primary border-4 border-surface" aria-hidden="true"></span>
        
<div class="flex flex-wrap items-center justify-between gap-4 border-b border-primary/15 pb-4">
  <div class="flex items-center gap-4 min-w-0">
    ${exp.logo ? `
      <a href="${exp.companyUrl}"
         target="_blank"
         rel="noopener noreferrer"
         class="w-14 h-14 sm:w-[72px] sm:h-[72px] shrink-0 rounded-xl bg-white p-2 flex items-center justify-center hover:scale-105 transition-transform duration-300">
        <img
          src="${exp.logo}"
          alt="${exp.organization} logo"
          class="w-full h-full object-contain"
          loading="lazy"
        />
      </a>
    ` : ''}
    <div class="flex flex-col gap-1 min-w-0">
      <span class="text-[15px] font-semibold tracking-[0.12em] uppercase text-primary">
        ${exp.organization}
      </span>
      <span class="text-[12px] text-on-surface-muted">
        ${exp.collaboration || ''}
      </span>
    </div>
  </div>
  <span class="text-[13px] text-on-surface-muted tabular-nums">
    ${exp.duration}
  </span>
</div>

        <h3 class="font-headline text-[28px] leading-[34px] font-medium text-warm-ivory">${exp.role}</h3>
        <p class="text-[15px] leading-[24px] text-on-surface-muted">${exp.description}</p>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-3 border-t border-primary/15">
          ${exp.highlights
            .map(
              (h) =>
                `<span class="text-[13px] text-warm-ivory flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-primary"></span>${h}</span>`
            )
            .join('')}
        </div>
      </article>`
    )
    .join('');

  const eduMarkup = education
    .map(
      (edu) => `
      <article class="timeline-card luxury-card relative rounded-xl p-6 lg:p-7 flex flex-col gap-2">
        <span class="absolute -left-[41px] top-7 w-4 h-4 rounded-full ${
          edu.current ? 'bg-primary' : 'bg-secondary'
        } border-4 border-surface" aria-hidden="true"></span>
        <span class="text-[11px] font-semibold tracking-[0.18em] uppercase text-primary tabular-nums">${edu.period}</span>
        <h3 class="font-headline text-[24px] leading-[30px] font-semibold text-warm-ivory">${edu.degree}</h3>
        <p class="text-[15px] leading-[24px] text-on-surface-muted">${edu.institution}</p>
      </article>`
    )
    .join('');

  const certMarkup = certifications
    .map((cert, i) => {
      const badge = getOrgBadge(cert.orgKey);
      const previewBtn = cert.localPdfUrl
        ? `
        <button
          type="button"
          data-preview-cert="${i}"
          class="inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.15em] uppercase text-on-surface-muted hover:text-primary transition-colors py-1"
        >
          <i data-lucide="maximize-2" class="w-3.5 h-3.5 text-primary"></i>
          <span>Preview PDF</span>
        </button>`
        : '';

      return `
      <article class="cert-card luxury-card h-full rounded-xl p-6 flex flex-col justify-between gap-5">
        <div class="flex flex-col gap-4">
          <header class="flex items-center justify-between gap-3">
            <div class="flex items-center gap-3 min-w-0">
              <span class="w-9 h-9 rounded-sm border border-primary/50 bg-surface/70 flex items-center justify-center font-headline text-[14px] font-bold text-primary shrink-0">
                ${badge.mark}
              </span>
              <span class="text-[11px] font-semibold tracking-[0.16em] uppercase text-primary truncate">${cert.issuer}</span>
            </div>
            <span class="text-[11px] text-on-surface-muted tabular-nums shrink-0">${cert.date}</span>
          </header>
          <h3 class="font-headline text-[22px] leading-[28px] font-semibold text-warm-ivory">${cert.title}</h3>
          <p class="text-[13px] leading-[20px] text-on-surface-muted">${cert.description}</p>
          ${
            cert.credentialId
              ? `<span class="text-[10px] tracking-[0.14em] uppercase text-on-surface-muted/90">ID: ${cert.credentialId}</span>`
              : ''
          }
        </div>
        <footer class="pt-4 border-t border-primary/20 flex flex-wrap items-center justify-between gap-3">
          <a
            href="${cert.certificateUrl}"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] uppercase text-warm-ivory hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm py-1"
          >
            <span>View Certificate</span>
            <i data-lucide="external-link" class="w-3.5 h-3.5 text-primary"></i>
          </a>
          ${previewBtn}
        </footer>
      </article>`;
    })
    .join('');

  const achievementsMarkup = achievements
    .map((ach, idx) => {
      const badge = getOrgBadge(ach.orgKey);
      const localButton = ach.localPdfUrl
        ? `
        <button
          type="button"
          data-preview-achievement="${idx}"
          class="inline-flex items-center gap-2 border border-primary/60 text-warm-ivory px-4 py-2 rounded-sm text-[11px] font-semibold tracking-[0.16em] uppercase hover:border-primary hover:text-primary transition-colors"
        >
          <i data-lucide="file-text" class="w-3.5 h-3.5 text-primary"></i>
          <span>View Certificate</span>
        </button>`
        : ach.localImageUrl
          ? `
        <button
          type="button"
          data-preview-achievement="${idx}"
          class="inline-flex items-center gap-2 border border-primary/60 text-warm-ivory px-4 py-2 rounded-sm text-[11px] font-semibold tracking-[0.16em] uppercase hover:border-primary hover:text-primary transition-colors"
        >
          <i data-lucide="maximize-2" class="w-3.5 h-3.5 text-primary"></i>
          <span>Preview Certificate</span>
        </button>`
          : '';

      return `
      <article class="cert-card luxury-card rounded-xl p-6 lg:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 border-primary/45">
        <div class="flex items-start gap-5">
          <div class="w-14 h-14 rounded-full border border-primary flex items-center justify-center text-primary shrink-0 mt-0.5">
            <i data-lucide="trophy" class="w-6 h-6"></i>
          </div>
          <div class="flex flex-col gap-1.5">
            <div class="flex flex-wrap items-center gap-2">
              <span class="text-[11px] font-semibold tracking-[0.18em] uppercase text-primary">${ach.badge}</span>
              <span class="text-[11px] text-on-surface-muted">· ${badge.label || ach.organizer}</span>
            </div>
            <h3 class="font-headline text-[26px] leading-[32px] font-medium text-warm-ivory">${ach.title}</h3>
            <p class="text-[14px] leading-[22px] text-on-surface-muted max-w-2xl">${ach.description}</p>
          </div>
        </div>
        <div class="flex flex-wrap items-center gap-3 shrink-0">
          <a
            href="${ach.linkedinUrl}"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 bg-primary text-on-primary px-4 py-2 rounded-sm text-[11px] font-semibold tracking-[0.16em] uppercase hover:bg-warm-ivory transition-colors"
          >
            ${LINKEDIN_ICON_SVG}
            <span>LinkedIn Post</span>
          </a>
          ${localButton}
        </div>
      </article>`;
    })
    .join('');

  const currentYear = new Date().getFullYear();

  return `
  <!-- LAYER 1: ONE Continuous Fixed Cinematic Video Background -->
  <div class="ambient-video-layer" aria-hidden="true">
    <img
      src="./ambient-bg-poster.jpg"
      alt=""
      class="absolute inset-0 w-full h-full object-cover"
      decoding="async"
    />
    <video
      id="ambient-bg-video"
      autoplay
      loop
      muted
      playsinline
      preload="auto"
      poster="./ambient-bg-poster.jpg"
      class="relative w-full h-full object-cover"
    >
      <source src="./ambient-bg.webm" type="video/webm" />
    </video>
    <div class="ambient-video-overlay"></div>
  </div>

  <!-- FIXED TOP NAVIGATION HEADER -->
  <header id="site-header" class="site-header">
    <div class="max-w-7xl mx-auto px-6 lg:px-12 h-20 flex items-center justify-between gap-4">
      <a href="#home" class="flex items-center gap-3.5 group shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm">
        <span class="w-10 h-10 rounded-sm border border-primary/80 flex items-center justify-center font-headline text-[22px] font-semibold text-primary transition-colors group-hover:bg-primary group-hover:text-on-primary">
          ${profile.initials}
        </span>
        <span class="text-[11px] sm:text-[12px] font-semibold tracking-[0.22em] uppercase text-warm-ivory group-hover:text-primary transition-colors whitespace-nowrap">
          ${profile.name}
        </span>
      </a>

      <nav aria-label="Primary Navigation" class="hidden xl:flex items-center gap-7">
        ${renderNavLinks(false)}
      </nav>

      <button
        id="mobile-menu-toggle"
        type="button"
        aria-expanded="false"
        aria-controls="mobile-menu-overlay"
        aria-label="Open navigation menu"
        class="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-sm border border-primary/40 text-warm-ivory hover:border-primary hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        <i data-lucide="menu" class="w-5 h-5"></i>
      </button>
    </div>

    <div class="h-[2px] w-full bg-transparent pointer-events-none" aria-hidden="true">
      <div id="scroll-progress-bar" class="h-full w-full bg-primary origin-left scale-x-0"></div>
    </div>
  </header>

  <!-- Full-Screen Mobile Navigation Overlay -->
  <div
    id="mobile-menu-overlay"
    class="fixed inset-0 z-50 hidden flex-col justify-between bg-surface/95 backdrop-blur-xl px-6 pt-24 pb-8 xl:hidden overflow-y-auto"
    role="dialog"
    aria-modal="true"
    aria-label="Mobile Navigation"
  >
    <div class="flex items-center justify-between border-b border-primary/25 pb-4">
      <span class="text-[11px] font-semibold tracking-[0.22em] uppercase text-primary">Navigation</span>
      <button
        id="mobile-menu-close"
        type="button"
        aria-label="Close navigation menu"
        class="inline-flex items-center justify-center w-10 h-10 rounded-sm border border-primary/40 text-warm-ivory hover:border-primary hover:text-primary transition-colors"
      >
        <i data-lucide="x" class="w-5 h-5"></i>
      </button>
    </div>
    <nav class="flex flex-col my-auto py-4">
      ${renderNavLinks(true)}
    </nav>
    <div class="pt-4 border-t border-primary/20 flex items-center justify-between text-[12px] text-on-surface-muted">
      <span>${profile.location}</span>
      <a href="mailto:${profile.email}" class="text-primary">${profile.email}</a>
    </div>
  </div>

  <!-- CHAPTER 01: Fullscreen Scroll-Driven Cinematic Intro -->
  <section id="intro" class="sequence-section" aria-label="Cinematic portfolio intro animation">
    <div class="canvas-wrapper">
      <canvas id="hero-canvas"></canvas>
      <div id="intro-transition-veil" class="intro-transition-veil" aria-hidden="true"></div>
      <button
        id="skip-intro-btn"
        type="button"
        aria-label="Skip intro and jump to portfolio"
        class="absolute bottom-6 right-6 z-20 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface/80 backdrop-blur-md border border-primary/45 text-[11px] font-semibold tracking-[0.18em] uppercase text-warm-ivory hover:border-primary hover:text-primary transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        <span>Skip Intro</span>
        <i data-lucide="chevrons-down" class="w-3.5 h-3.5 text-primary"></i>
      </button>
    </div>
  </section>

  <!-- LAYER 2 & LAYER 3: Structured Editorial Chapters over Continuous Video -->
  <main class="relative z-10 flex-1">
    <!-- CHAPTER 02: HERO -->
    <section id="home" class="section-frame section-frame--espresso">
      <div class="chapter-divider" aria-hidden="true"></div>
      <div class="max-w-7xl mx-auto px-6 lg:px-12 py-20 lg:py-28 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div class="lg:col-span-6 flex flex-col gap-6">
          <div class="flex flex-col gap-3">
            <span class="hero-stagger text-[11px] font-semibold tracking-[0.2em] uppercase text-primary">
              ${profile.name} — ${profile.role}
            </span>
            <h1 class="hero-stagger font-headline text-[38px] leading-[44px] sm:text-[54px] sm:leading-[60px] lg:text-[68px] lg:leading-[74px] tracking-[-1.2px] font-medium text-warm-ivory">
              ${profile.heroHeadline}
            </h1>
          </div>
          <p class="hero-stagger text-[16px] leading-[26px] text-on-surface-muted max-w-prose">
            ${profile.heroDescription}
          </p>

          <div class="hero-stagger flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#projects"
              data-magnetic
              class="inline-flex items-center justify-center gap-2 bg-primary text-on-primary px-6 py-3.5 rounded-sm text-[13px] font-semibold tracking-[0.15em] uppercase transition-colors hover:bg-warm-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary whitespace-nowrap"
            >
              <span>Explore My Work</span>
              <i data-lucide="arrow-down-right" class="w-4 h-4"></i>
            </a>

            <a
              id="download-resume-btn"
              href="${assets.resumeUrl}"
              download="${assets.resumeFileName}"
              data-magnetic
              class="inline-flex items-center justify-center gap-2 bg-surface/50 text-warm-ivory border border-primary/80 px-6 py-3.5 rounded-sm text-[13px] font-semibold tracking-[0.15em] uppercase transition-colors hover:bg-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary whitespace-nowrap"
            >
              <i data-lucide="file-text" class="w-4 h-4 text-primary"></i>
              <span>Download Resume</span>
            </a>
          </div>

          <div class="hero-stagger flex flex-wrap items-center gap-6 pt-4 border-t border-primary/20">
            <a
              href="${assets.linkedInUrl}"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] uppercase text-on-surface-muted hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm py-1"
            >
              <span class="text-primary">${LINKEDIN_ICON_SVG}</span>
              <span>LinkedIn</span>
            </a>
            <a
              href="${assets.githubProfileUrl}"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] uppercase text-on-surface-muted hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm py-1"
            >
              <span class="text-primary">${GITHUB_ICON_SVG}</span>
              <span>GitHub</span>
            </a>
          </div>
        </div>

        <div class="lg:col-span-6">
          <div class="hero-portrait-frame relative rounded-xl overflow-hidden border border-primary/45 bg-surface-container aspect-video shadow-2xl">
            <img
              src="${profile.heroPortrait}"
              alt="Editorial golden-hour portrait of Karan Devalla"
              class="hero-parallax-img w-full h-full object-cover object-[50%_32%] scale-[1.04]"
              loading="eager"
              decoding="async"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-surface/85 via-transparent to-transparent pointer-events-none"></div>
            <div class="absolute bottom-4 left-5 right-5 flex items-center justify-between gap-2">
              <span class="text-[10px] font-medium tracking-[0.15em] uppercase text-warm-ivory">${profile.location}</span>
              <span class="text-[10px] font-medium tracking-[0.15em] uppercase text-primary">${profile.educationBadge}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CHAPTER 03: ABOUT ME -->
    <section id="about" class="section-frame section-frame--walnut">
      <div class="chapter-divider" aria-hidden="true"></div>
      <div class="max-w-7xl mx-auto px-6 lg:px-12 py-20 lg:py-28 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div class="lg:col-span-6">
          <div class="reveal-mask relative rounded-xl overflow-hidden border border-primary/30 bg-surface-container aspect-video shadow-2xl">
            <img
              src="${profile.aboutPortrait}"
              alt="Editorial portrait of Karan Devalla in golden-hour study lighting"
              class="w-full h-full object-cover object-[50%_30%]"
              loading="lazy"
              decoding="async"
            />
            <div class="absolute inset-0 bg-gradient-to-tr from-surface/65 via-transparent to-transparent pointer-events-none"></div>
          </div>
        </div>

        <div class="lg:col-span-6 flex flex-col gap-6">
          <div class="flex flex-col gap-2">
            <span class="section-reveal text-[11px] font-semibold tracking-[0.2em] uppercase text-primary">About Me</span>
            <h2 class="section-reveal font-headline text-[34px] leading-[40px] lg:text-[50px] lg:leading-[56px] tracking-[-0.8px] font-medium text-warm-ivory">
              ${profile.aboutHeadline}
            </h2>
          </div>
          <p class="section-reveal text-[16px] leading-[26px] text-on-surface-muted">
            ${profile.aboutDescription}
          </p>
          <div class="section-reveal grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            ${focusMarkup}
          </div>
        </div>
      </div>
    </section>

    <!-- CHAPTER 04: SKILLS & TECHNOLOGIES -->
    <section id="skills" class="section-frame section-frame--espresso">
      <div class="chapter-divider" aria-hidden="true"></div>
      <div class="max-w-7xl mx-auto px-6 lg:px-12 py-20 lg:py-28 flex flex-col gap-12">
        <div class="flex flex-col gap-2 max-w-2xl">
          <span class="section-reveal text-[11px] font-semibold tracking-[0.2em] uppercase text-primary">Skills &amp; Technologies</span>
          <h2 class="section-reveal font-headline text-[34px] leading-[40px] lg:text-[50px] lg:leading-[56px] tracking-[-0.8px] font-medium text-warm-ivory">
            Tools Behind My Thinking.
          </h2>
        </div>

        <div class="bento-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          ${skillCardsMarkup}

          <article class="bento-card luxury-card md:col-span-2 h-full rounded-xl p-6 flex flex-col gap-5">
            <header class="flex items-center justify-between border-b border-primary/20 pb-3">
              <span class="text-[11px] font-semibold tracking-[0.18em] uppercase text-warm-ivory">Professional Skills</span>
              <i data-lucide="compass" class="w-4 h-4 text-primary"></i>
            </header>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-6">
              ${profSkillsMarkup}
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- CHAPTER 05: FEATURED & VERIFIED PROJECTS -->
    <section id="projects" class="section-frame section-frame--walnut">
      <div class="chapter-divider" aria-hidden="true"></div>
      <div class="max-w-7xl mx-auto px-6 lg:px-12 py-20 lg:py-28 flex flex-col gap-12 lg:gap-14">
        <div class="flex flex-col gap-2 max-w-2xl">
          <span class="section-reveal text-[11px] font-semibold tracking-[0.2em] uppercase text-primary">Selected Works</span>
          <h2 class="section-reveal font-headline text-[34px] leading-[40px] lg:text-[50px] lg:leading-[56px] tracking-[-0.8px] font-medium text-warm-ivory">
            Selected Works.
          </h2>
          <p class="section-reveal text-[16px] leading-[26px] text-on-surface-muted">
            Verified dashboards, Python scrapers, machine learning models, and AI workflow automations from my resume and LinkedIn.
          </p>
        </div>

        <div class="flex flex-col gap-10 lg:gap-12">
          ${renderProjects()}
        </div>
      </div>
    </section>

    <!-- CHAPTER 06: EXPERIENCE -->
    <section id="experience" class="section-frame section-frame--espresso">
      <div class="chapter-divider" aria-hidden="true"></div>
      <div class="max-w-7xl mx-auto px-6 lg:px-12 py-20 lg:py-28 flex flex-col gap-12">
        <div class="flex flex-col gap-2 max-w-2xl">
          <span class="section-reveal text-[11px] font-semibold tracking-[0.2em] uppercase text-primary">Experience</span>
          <h2 class="section-reveal font-headline text-[34px] leading-[40px] lg:text-[50px] lg:leading-[56px] tracking-[-0.8px] font-medium text-warm-ivory">
            Professional Journey.
          </h2>
        </div>

        <div class="relative pl-8 flex flex-col gap-8">
          <span class="timeline-rail absolute left-0 top-0 bottom-0 w-px bg-primary/60 origin-top" aria-hidden="true"></span>
          ${expMarkup}
        </div>
      </div>
    </section>

    <!-- CHAPTER 07: EDUCATION -->
    <section id="education" class="section-frame section-frame--walnut">
      <div class="chapter-divider" aria-hidden="true"></div>
      <div class="max-w-7xl mx-auto px-6 lg:px-12 py-20 lg:py-28 flex flex-col gap-12">
        <div class="flex flex-col gap-2 max-w-2xl">
          <span class="section-reveal text-[11px] font-semibold tracking-[0.2em] uppercase text-primary">Education</span>
          <h2 class="section-reveal font-headline text-[34px] leading-[40px] lg:text-[50px] lg:leading-[56px] tracking-[-0.8px] font-medium text-warm-ivory">
            Academic Foundation.
          </h2>
        </div>

        <div class="relative pl-8 flex flex-col gap-6">
          <span class="timeline-rail absolute left-0 top-0 bottom-0 w-px bg-primary/40 origin-top" aria-hidden="true"></span>
          ${eduMarkup}
        </div>
      </div>
    </section>

    <!-- CHAPTER 08: CERTIFICATIONS -->
    <section id="certifications" class="section-frame section-frame--espresso">
      <div class="chapter-divider" aria-hidden="true"></div>
      <div class="max-w-7xl mx-auto px-6 lg:px-12 py-20 lg:py-28 flex flex-col gap-12">
        <div class="flex flex-col gap-2 max-w-2xl">
          <span class="section-reveal text-[11px] font-semibold tracking-[0.2em] uppercase text-primary">Certifications</span>
          <h2 class="section-reveal font-headline text-[34px] leading-[40px] lg:text-[50px] lg:leading-[56px] tracking-[-0.8px] font-medium text-warm-ivory">
            Verified Credentials &amp; Simulations.
          </h2>
        </div>

        <div class="cert-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          ${certMarkup}
        </div>
      </div>
    </section>

    <!-- CHAPTER 09: ACHIEVEMENTS -->
    <section id="achievements" class="section-frame section-frame--walnut">
      <div class="chapter-divider" aria-hidden="true"></div>
      <div class="max-w-7xl mx-auto px-6 lg:px-12 py-20 lg:py-24 flex flex-col gap-10">
        <div class="flex flex-col gap-2 max-w-2xl">
          <span class="section-reveal text-[11px] font-semibold tracking-[0.2em] uppercase text-primary">Achievements</span>
          <h2 class="section-reveal font-headline text-[34px] leading-[40px] lg:text-[46px] lg:leading-[52px] tracking-[-0.8px] font-medium text-warm-ivory">
            Recognition &amp; Milestones.
          </h2>
        </div>

        <div class="flex flex-col gap-6">
          ${achievementsMarkup}
        </div>
      </div>
    </section>

    <!-- CHAPTER 10: CONTACT -->
    <section id="contact" class="section-frame section-frame--espresso">
      <div class="chapter-divider" aria-hidden="true"></div>
      <div class="max-w-7xl mx-auto px-6 lg:px-12 py-20 lg:py-28 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div class="lg:col-span-5 flex flex-col gap-6">
          <div class="flex flex-col gap-2">
            <span class="section-reveal text-[11px] font-semibold tracking-[0.2em] uppercase text-primary">Contact</span>
            <h2 class="section-reveal font-headline text-[34px] leading-[40px] lg:text-[50px] lg:leading-[56px] tracking-[-0.8px] font-medium text-warm-ivory">
              Let's Create Something Meaningful With Data.
            </h2>
          </div>
          <p class="section-reveal text-[16px] leading-[26px] text-on-surface-muted">
            I'm always interested in exploring opportunities, collaborating on analytical projects, and connecting with people who believe in the power of data.
          </p>

          <div class="flex flex-col gap-4 pt-4 border-t border-primary/20">
            <div class="flex items-center gap-3">
              <i data-lucide="mail" class="w-4 h-4 text-primary shrink-0"></i>
              <a href="mailto:${profile.email}" class="text-[15px] text-warm-ivory hover:text-primary transition-colors">
                ${profile.email}
              </a>
            </div>
            <div class="flex items-center gap-3">
              <i data-lucide="phone" class="w-4 h-4 text-primary shrink-0"></i>
              <a href="tel:${profile.phone}" class="text-[15px] text-warm-ivory hover:text-primary transition-colors">
                +91 ${profile.phone}
              </a>
            </div>
            <div class="flex items-center gap-3">
              <i data-lucide="map-pin" class="w-4 h-4 text-primary shrink-0"></i>
              <span class="text-[15px] text-warm-ivory">${profile.location}</span>
            </div>
            <div class="flex flex-wrap items-center gap-6 pt-2">
              <a
                href="${assets.linkedInUrl}"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] uppercase text-primary hover:text-warm-ivory transition-colors"
              >
                ${LINKEDIN_ICON_SVG}
                <span>LinkedIn</span>
              </a>
              <a
                href="${assets.githubProfileUrl}"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] uppercase text-primary hover:text-warm-ivory transition-colors"
              >
                ${GITHUB_ICON_SVG}
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </div>

        <div class="lg:col-span-7 luxury-card rounded-xl p-6 lg:p-8">
          <form id="contact-form" novalidate class="flex flex-col gap-5">
          <input type="hidden" name="access_key"
          value="e60c81e5-3881-4f63-a477-72df657d5e84">

          <input type="checkbox" name="botcheck"
          style="display: none;">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <label class="flex flex-col gap-2">
                <span class="text-[11px] font-semibold tracking-[0.18em] uppercase text-on-surface-muted">Name</span>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  minlength="2"
                  placeholder="Your name"
                  class="w-full bg-surface/80 border border-outline-subtle rounded-sm px-4 py-3 text-[15px] text-warm-ivory placeholder:text-on-surface-muted/60 focus:outline-none focus:border-primary focus-visible:ring-2 focus-visible:ring-primary transition-colors"
                />
                <span id="error-name" class="text-[12px] text-error hidden"></span>
              </label>

              <label class="flex flex-col gap-2">
                <span class="text-[11px] font-semibold tracking-[0.18em] uppercase text-on-surface-muted">Email</span>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@domain.com"
                  class="w-full bg-surface/80 border border-outline-subtle rounded-sm px-4 py-3 text-[15px] text-warm-ivory placeholder:text-on-surface-muted/60 focus:outline-none focus:border-primary focus-visible:ring-2 focus-visible:ring-primary transition-colors"
                />
                <span id="error-email" class="text-[12px] text-error hidden"></span>
              </label>
            </div>

            <label class="flex flex-col gap-2">
              <span class="text-[11px] font-semibold tracking-[0.18em] uppercase text-on-surface-muted">Subject</span>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                required
                minlength="3"
                placeholder="Project inquiry or opportunity"
                class="w-full bg-surface/80 border border-outline-subtle rounded-sm px-4 py-3 text-[15px] text-warm-ivory placeholder:text-on-surface-muted/60 focus:outline-none focus:border-primary focus-visible:ring-2 focus-visible:ring-primary transition-colors"
              />
              <span id="error-subject" class="text-[12px] text-error hidden"></span>
            </label>

            <label class="flex flex-col gap-2">
              <span class="text-[11px] font-semibold tracking-[0.18em] uppercase text-on-surface-muted">Message</span>
              <textarea
                id="contact-message"
                name="message"
                rows="4"
                required
                minlength="10"
                placeholder="Share a brief note..."
                class="w-full bg-surface/80 border border-outline-subtle rounded-sm px-4 py-3 text-[15px] text-warm-ivory placeholder:text-on-surface-muted/60 focus:outline-none focus:border-primary focus-visible:ring-2 focus-visible:ring-primary transition-colors"
              ></textarea>
              <span id="error-message" class="text-[12px] text-error hidden"></span>
            </label>

            <div id="contact-fallback-box" class="hidden rounded-lg border border-primary/50 bg-surface/85 p-4 flex flex-col gap-3">
              <p class="text-[13px] leading-[20px] text-warm-ivory">
                Direct email draft prepared — no backend mail API is configured on this static site, so your default email app will send it directly to <strong class="text-primary">${profile.email}</strong>.
              </p>
              <div class="flex flex-wrap items-center gap-3">
                <a
                  id="contact-mailto-link"
                  href="mailto:${profile.email}"
                  class="inline-flex items-center gap-2 bg-primary text-on-primary px-4 py-2 rounded-sm text-[11px] font-semibold tracking-[0.16em] uppercase hover:bg-warm-ivory transition-colors"
                >
                  <i data-lucide="send" class="w-3.5 h-3.5"></i>
                  <span>Open Email App</span>
                </a>
                <button
                  id="copy-email-btn"
                  type="button"
                  class="inline-flex items-center gap-2 border border-outline px-4 py-2 rounded-sm text-[11px] font-semibold tracking-[0.16em] uppercase text-warm-ivory hover:border-primary hover:text-primary transition-colors"
                >
                  <i data-lucide="copy" class="w-3.5 h-3.5"></i>
                  <span>Copy Email Address</span>
                </button>
                <span id="copy-email-status" class="text-[12px] text-success hidden">Copied ${profile.email}</span>
              </div>
            </div>

            <div class="flex justify-end pt-1">
              <button
                type="submit"
                data-magnetic
                class="inline-flex items-center justify-center gap-2 bg-primary text-on-primary px-6 py-3.5 rounded-sm text-[13px] font-semibold tracking-[0.15em] uppercase transition-colors hover:bg-warm-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary whitespace-nowrap"
              >
                <span>Send Message</span>
                <i data-lucide="mail" class="w-4 h-4"></i>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  </main>

  <!-- FOOTER -->
  <footer class="section-frame section-frame--walnut">
    <div class="max-w-7xl mx-auto px-6 lg:px-12 py-8 flex flex-wrap items-center justify-between gap-4">
      <div class="flex items-center gap-3">
        <span class="w-8 h-8 rounded-sm border border-primary/80 flex items-center justify-center font-headline text-[18px] font-semibold text-primary shrink-0">
          ${profile.initials}
        </span>
        <span class="text-[13px] text-on-surface-muted">
          © ${currentYear} ${profile.name} · ${profile.role}
        </span>
      </div>

      <div class="flex flex-wrap items-center gap-5">
        <a
          href="${assets.linkedInUrl}"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.16em] uppercase text-on-surface-muted hover:text-primary transition-colors"
        >
          ${LINKEDIN_ICON_SVG}
          <span>LinkedIn</span>
        </a>
        <a
          href="${assets.githubProfileUrl}"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.16em] uppercase text-on-surface-muted hover:text-primary transition-colors"
        >
          ${GITHUB_ICON_SVG}
          <span>GitHub</span>
        </a>
        <a href="mailto:${profile.email}" class="text-[11px] font-semibold tracking-[0.16em] uppercase text-on-surface-muted hover:text-primary transition-colors">
          Email
        </a>
        <button
          id="back-to-top-btn"
          type="button"
          aria-label="Back to top"
          data-magnetic
          class="inline-flex items-center justify-center w-10 h-10 rounded-full border border-primary/50 bg-surface-container text-primary transition-colors hover:bg-primary hover:text-on-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary shrink-0"
        >
          <i data-lucide="arrow-up" class="w-4 h-4"></i>
        </button>
      </div>
    </div>
  </footer>

  <!-- Fullscreen Preview & Certificate Modal -->
  <div
    id="detail-modal"
    class="fixed inset-0 z-[70] hidden items-center justify-center bg-surface/92 backdrop-blur-md p-4 sm:p-6"
    role="dialog"
    aria-modal="true"
    aria-labelledby="modal-title"
  >
    <div id="modal-panel" class="max-w-5xl w-full max-h-[92dvh] overflow-y-auto bg-surface-container border border-primary/50 rounded-xl p-5 sm:p-7 flex flex-col gap-5">
      <div class="flex items-start justify-between gap-4 border-b border-primary/20 pb-4">
        <div class="flex flex-col gap-1">
          <span id="modal-eyebrow" class="text-[11px] font-semibold tracking-[0.18em] uppercase text-primary"></span>
          <h3 id="modal-title" class="font-headline text-[26px] leading-[32px] font-medium text-warm-ivory">Preview</h3>
        </div>
        <button
          id="modal-close-btn"
          type="button"
          aria-label="Close preview"
          class="inline-flex items-center justify-center w-9 h-9 rounded-sm border border-primary/30 text-on-surface-muted hover:border-primary hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary shrink-0"
        >
          <i data-lucide="x" class="w-5 h-5"></i>
        </button>
      </div>
      <div id="modal-body" class="flex flex-col gap-4 text-[15px] leading-[24px] text-on-surface-muted"></div>
      <div class="pt-3 border-t border-primary/20 flex justify-end gap-3">
        <button
          id="modal-done-btn"
          type="button"
          class="bg-primary text-on-primary px-5 py-2.5 rounded-sm text-[11px] font-semibold tracking-[0.18em] uppercase hover:bg-warm-ivory transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          Close
        </button>
      </div>
    </div>
  </div>
  `;
}
