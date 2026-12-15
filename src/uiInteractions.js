import { portfolioData } from './data/portfolioData.js';

export function initUiInteractions({ prefersReducedMotion }) {
  const modal = document.getElementById('detail-modal');
  const modalEyebrow = document.getElementById('modal-eyebrow');
  const modalTitle = document.getElementById('modal-title');
  const modalBody = document.getElementById('modal-body');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalDoneBtn = document.getElementById('modal-done-btn');

  let lastFocusedElement = null;
  const projectGalleryIndex = new Map(portfolioData.projects.map((p) => [p.id, 0]));

  function openModal({ eyebrow, title, html }) {
    if (!modal || !modalTitle || !modalBody || !modalEyebrow) return;
    lastFocusedElement = document.activeElement;
    modalEyebrow.textContent = eyebrow || '';
    modalTitle.textContent = title;
    modalBody.innerHTML = html;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';
    modalCloseBtn?.focus();
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    modalBody.innerHTML = '';
    document.body.style.overflow = '';
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  }

  modalCloseBtn?.addEventListener('click', closeModal);
  modalDoneBtn?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && !modal.classList.contains('hidden')) {
      closeModal();
    }
  });

  // Inline card gallery controls for multi-image LinkedIn posts
  function setProjectCardSlide(projectId, nextIdx) {
    const project = portfolioData.projects.find((p) => p.id === projectId);
    if (!project || !project.images.length) return;
    const total = project.images.length;
    const wrapped = ((nextIdx % total) + total) % total;
    projectGalleryIndex.set(projectId, wrapped);

    const imgEl = document.querySelector(`[data-project-img="${projectId}"]`);
    const counterEl = document.querySelector(`[data-gallery-counter="${projectId}"]`);
    if (imgEl) imgEl.setAttribute('src', project.images[wrapped]);
    if (counterEl) counterEl.textContent = `${wrapped + 1} / ${total}`;
  }

  document.querySelectorAll('[data-gallery-prev]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-gallery-prev');
      setProjectCardSlide(id, (projectGalleryIndex.get(id) || 0) - 1);
    });
  });

  document.querySelectorAll('[data-gallery-next]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-gallery-next');
      setProjectCardSlide(id, (projectGalleryIndex.get(id) || 0) + 1);
    });
  });

  // Fullscreen Project Image Gallery Lightbox
  function openProjectLightbox(projectId, startIndex = 0) {
    const project = portfolioData.projects.find((p) => p.id === projectId);
    if (!project || !project.images.length) return;

    let currentIdx = startIndex;
    const total = project.images.length;

    const thumbStrip =
      total > 1
        ? `<div class="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div class="flex flex-wrap gap-2">
              ${project.images
                .map(
                  (src, idx) => `
                  <button
                    type="button"
                    data-lightbox-thumb="${idx}"
                    class="w-16 h-10 rounded-sm overflow-hidden border ${
                      idx === currentIdx ? 'border-primary ring-1 ring-primary' : 'border-primary/25 opacity-70 hover:opacity-100'
                    } bg-[#120f0d]"
                  >
                    <img src="${src}" alt="" class="w-full h-full object-contain" />
                  </button>`
                )
                .join('')}
            </div>
            <span id="lightbox-counter" class="text-[11px] font-semibold tracking-[0.16em] uppercase text-primary tabular-nums">
              Slide ${currentIdx + 1} of ${total}
            </span>
          </div>`
        : '';

    openModal({
      eyebrow: project.number,
      title: project.title,
      html: `
        <div class="relative rounded-lg overflow-hidden border border-primary/35 bg-[#120f0d] max-h-[68dvh] flex items-center justify-center">
          <img
            id="lightbox-main-img"
            src="${project.images[currentIdx]}"
            alt="${project.title} slide ${currentIdx + 1}"
            class="max-h-[68dvh] w-auto max-w-full object-contain"
          />
        </div>
        ${thumbStrip}
        <div class="flex flex-wrap items-center justify-between gap-3 pt-1">
          <p class="text-[13px] text-on-surface-muted max-w-2xl">${project.summary}</p>
          <a
            href="${project.linkedinUrl}"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 bg-primary text-on-primary px-4 py-2 rounded-sm text-[11px] font-semibold tracking-[0.16em] uppercase hover:bg-warm-ivory transition-colors shrink-0"
          >
            <span>Open LinkedIn Post</span>
          </a>
        </div>
      `,
    });

    if (total > 1) {
      modalBody.querySelectorAll('[data-lightbox-thumb]').forEach((thumb) => {
        thumb.addEventListener('click', () => {
          currentIdx = Number(thumb.getAttribute('data-lightbox-thumb'));
          const mainImg = document.getElementById('lightbox-main-img');
          const counter = document.getElementById('lightbox-counter');
          if (mainImg) mainImg.setAttribute('src', project.images[currentIdx]);
          if (counter) counter.textContent = `Slide ${currentIdx + 1} of ${total}`;
          modalBody.querySelectorAll('[data-lightbox-thumb]').forEach((t, i) => {
            t.classList.toggle('border-primary', i === currentIdx);
            t.classList.toggle('ring-1', i === currentIdx);
            t.classList.toggle('ring-primary', i === currentIdx);
            t.classList.toggle('opacity-70', i !== currentIdx);
          });
        });
      });
    }
  }

  document.querySelectorAll('[data-preview-project]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-preview-project');
      openProjectLightbox(id, projectGalleryIndex.get(id) || 0);
    });
  });

  // Fullscreen Certificate PDF Preview
  document.querySelectorAll('[data-preview-cert]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-preview-cert'));
      const cert = portfolioData.certifications[idx];
      if (!cert || !cert.localPdfUrl) return;
      openModal({
        eyebrow: `${cert.issuer} · ${cert.date}`,
        title: cert.title,
        html: `
          <div class="rounded-lg overflow-hidden border border-primary/35 bg-[#120f0d] h-[68dvh]">
            <iframe src="${cert.localPdfUrl}" title="${cert.title}" class="w-full h-full border-0"></iframe>
          </div>
          <div class="flex justify-between items-center gap-3">
            <span class="text-[12px] text-on-surface-muted">${cert.credentialId ? `Credential ID: ${cert.credentialId}` : ''}</span>
            <a href="${cert.localPdfUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 bg-primary text-on-primary px-4 py-2 rounded-sm text-[11px] font-semibold tracking-[0.16em] uppercase hover:bg-warm-ivory transition-colors">
              <span>Open PDF in New Tab</span>
            </a>
          </div>
        `,
      });
    });
  });

  // Fullscreen Achievement Certificate Preview
  document.querySelectorAll('[data-preview-achievement]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-preview-achievement'));
      const ach = portfolioData.achievements[idx];
      if (!ach) return;

      if (ach.localPdfUrl) {
        openModal({
          eyebrow: `${ach.badge} · ${ach.organizer}`,
          title: ach.title,
          html: `
            <div class="rounded-lg overflow-hidden border border-primary/35 bg-[#120f0d] h-[68dvh]">
              <iframe src="${ach.localPdfUrl}" title="${ach.title}" class="w-full h-full border-0"></iframe>
            </div>
            <div class="flex justify-end">
              <a href="${ach.localPdfUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 bg-primary text-on-primary px-4 py-2 rounded-sm text-[11px] font-semibold tracking-[0.16em] uppercase hover:bg-warm-ivory transition-colors">
                <span>Open PDF in New Tab</span>
              </a>
            </div>
          `,
        });
      } else if (ach.localImageUrl) {
        openModal({
          eyebrow: `${ach.badge} · ${ach.organizer}`,
          title: ach.title,
          html: `
            <div class="rounded-lg overflow-hidden border border-primary/35 bg-[#120f0d] flex items-center justify-center max-h-[68dvh]">
              <img src="${ach.localImageUrl}" alt="${ach.title}" class="max-h-[68dvh] w-auto max-w-full object-contain" />
            </div>
          `,
        });
      }
    });
  });

  // Full-Screen Mobile Navigation Overlay
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mobileOverlay = document.getElementById('mobile-menu-overlay');
  const mobileClose = document.getElementById('mobile-menu-close');

  function setMobileMenu(open) {
    if (!mobileToggle || !mobileOverlay) return;
    mobileToggle.setAttribute('aria-expanded', String(open));
    mobileOverlay.classList.toggle('hidden', !open);
    mobileOverlay.classList.toggle('flex', open);
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) {
      mobileClose?.focus();
    }
  }

  mobileToggle?.addEventListener('click', () => {
    const isOpen = mobileToggle.getAttribute('aria-expanded') === 'true';
    setMobileMenu(!isOpen);
  });

  mobileClose?.addEventListener('click', () => setMobileMenu(false));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileOverlay && !mobileOverlay.classList.contains('hidden')) {
      setMobileMenu(false);
    }
  });

  // Smooth navigation scroll across desktop + mobile links with fixed header offset
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      setMobileMenu(false);
      const targetTop = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({
        top: Math.max(0, targetTop),
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    });
  });

  // Back to Top
  document.getElementById('back-to-top-btn')?.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  });

  // Real Contact Form Validation + Email Fallback
  const form = document.getElementById('contact-form');
  const fallbackBox = document.getElementById('contact-fallback-box');
  const mailtoLink = document.getElementById('contact-mailto-link');
  const copyBtn = document.getElementById('copy-email-btn');
  const copyStatus = document.getElementById('copy-email-status');

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function setFieldError(inputId, errorId, message) {
    const input = document.getElementById(inputId);
    const errEl = document.getElementById(errorId);
    if (!input || !errEl) return;

    if (message) {
      input.setAttribute('aria-invalid', 'true');
      input.classList.add('border-error');
      errEl.textContent = message;
      errEl.classList.remove('hidden');
    } else {
      input.removeAttribute('aria-invalid');
      input.classList.remove('border-error');
      errEl.textContent = '';
      errEl.classList.add('hidden');
    }
  }

  
  const formStatus = document.createElement('p');
  formStatus.id = 'contact-form-status';
  formStatus.className = 'text-[13px]';
  formStatus.setAttribute('role', 'status');
  formStatus.setAttribute('aria-live', 'polite');
  form?.appendChild(formStatus);

  form?.addEventListener('submit', async (e) => {
    e.preventDefault();

    const button = form.querySelector('button[type="submit"]');
    const buttonText = button.querySelector('span');

    if (button.disabled) return;

    fallbackBox?.classList.add('hidden');
    formStatus.textContent = '';

    const name = document.getElementById('contact-name').value.trim();
    const email = document.getElementById('contact-email').value.trim();
    const subject = document.getElementById('contact-subject').value.trim();
    const message = document.getElementById('contact-message').value.trim();

    let valid = true;

    if (name.length < 2) {
      setFieldError('contact-name', 'error-name', 'Please enter your name.');
      valid = false;
    } else {
      setFieldError('contact-name', 'error-name', '');
    }

    if (!emailRegex.test(email)) {
      setFieldError('contact-email', 'error-email', 'Please enter a valid email address.');
      valid = false;
    } else {
      setFieldError('contact-email', 'error-email', '');
    }

    if (subject.length < 3) {
      setFieldError('contact-subject', 'error-subject', 'Please enter a subject.');
      valid = false;
    } else {
      setFieldError('contact-subject', 'error-subject', '');
    }

    if (message.length < 10) {
      setFieldError('contact-message', 'error-message', 'Please write at least 10 characters.');
      valid = false;
    } else {
      setFieldError('contact-message', 'error-message', '');
    }

    if (!valid) return;

    button.disabled = true;
    buttonText.textContent = 'Sending...';
    formStatus.style.color = '#C8B49A';
    formStatus.textContent = 'Sending your message...';

    try {
      const formData = new FormData(form);

      formData.set('name', name);
      formData.set('email', email);
      formData.set('subject', subject);
      formData.set('message', message);
      formData.set('from_name', 'Karan Devalla Portfolio');

      const response = await fetch(
        'https://api.web3forms.com/submit',
        {
          method: 'POST',
          headers: {
            Accept: 'application/json'
          },
          body: formData
        }
      );

      const result = await response.json();

      if (response.ok && result.success) {
        formStatus.style.color = '#4CAF50';
        formStatus.textContent =
          'Your message has been sent successfully. Thank you for reaching out!';

        form.reset();
      } else {
        throw new Error(result.message || 'Submission failed');
      }

    } catch (error) {
      console.error('Contact form error:', error);

      formStatus.style.color = '#F44336';
      formStatus.textContent =
        'Unable to send your message. Please try again.';

    } finally {
      button.disabled = false;
      buttonText.textContent = 'Send Message';
    }
  });


  copyBtn?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.profile.email);
      copyStatus?.classList.remove('hidden');
    } catch {
      copyStatus?.classList.remove('hidden');
    }
  });
}
