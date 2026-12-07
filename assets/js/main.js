/**
 * ClarkContracts - Interactive Site Scripts
 */
document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Navigation Toggle
  const toggleBtn = document.querySelector('.mobile-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (toggleBtn && navLinks) {
    toggleBtn.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      toggleBtn.setAttribute('aria-expanded', String(isOpen));
    });
  }

  // 2. Smooth Header Hide on Scroll Down / Reveal on Scroll Up
  const siteHeader = document.querySelector('.site-header');
  if (siteHeader) {
    let lastScrollY = window.scrollY;
    let ticking = false;

    const updateHeader = () => {
      const currentScrollY = window.scrollY;
      const mobileMenuOpen = navLinks && navLinks.classList.contains('open');

      if (!mobileMenuOpen) {
        if (currentScrollY > 120 && currentScrollY > lastScrollY + 4) {
          siteHeader.classList.add('header-hidden');
        } else if (currentScrollY < lastScrollY - 4 || currentScrollY <= 80) {
          siteHeader.classList.remove('header-hidden');
        }
      }

      lastScrollY = currentScrollY <= 0 ? 0 : currentScrollY;
      ticking = false;
    };

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          window.requestAnimationFrame(updateHeader);
          ticking = true;
        }
      },
      { passive: true }
    );
  }

  // 3. Portfolio Filtering + Optional Search (Services & Resources)
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('[data-category]');
  const resourceSearch = document.getElementById('resourceSearch');
  let activeFilter = 'all';

  const applyPortfolioFilters = () => {
    const query = resourceSearch ? resourceSearch.value.trim().toLowerCase() : '';
    projectCards.forEach((card) => {
      const category = card.getAttribute('data-category') || '';
      const text = card.textContent.toLowerCase();
      const matchesCat = activeFilter === 'all' || category === activeFilter;
      const matchesQuery = !query || text.includes(query);
      card.style.display = matchesCat && matchesQuery ? '' : 'none';
    });
  };

  if (filterButtons.length && projectCards.length) {
    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterButtons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        activeFilter = btn.getAttribute('data-filter') || 'all';
        applyPortfolioFilters();
      });
    });
  }

  if (resourceSearch && projectCards.length) {
    resourceSearch.addEventListener('input', applyPortfolioFilters);
  }

  // 4. Generic Tab Switcher (Services Divisions)
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');
  if (tabBtns.length && tabPanels.length) {
    tabBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-tab');
        tabBtns.forEach((b) => b.classList.remove('active'));
        tabPanels.forEach((p) => p.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById(target)?.classList.add('active');
      });
    });
  }

  // 5. Services Process Stepper
  const stepperCards = document.querySelectorAll('.stepper-card');
  const stepTitle = document.getElementById('stepperDetailTitle');
  const stepText = document.getElementById('stepperDetailText');
  const stepBadge = document.getElementById('stepperDeliverable');

  if (stepperCards.length && stepTitle && stepText && stepBadge) {
    stepperCards.forEach((card) => {
      card.addEventListener('click', () => {
        stepperCards.forEach((c) => c.classList.remove('active'));
        card.classList.add('active');
        stepTitle.textContent = card.getAttribute('data-step-title') || '';
        stepText.textContent = card.getAttribute('data-step-detail') || '';
        stepBadge.textContent = card.getAttribute('data-step-deliverable') || '';
      });
    });
  }

  // 6. Industries Sector Switcher
  const sectorCards = document.querySelectorAll('.sector-card');
  const sectorTitle = document.getElementById('sectorBriefTitle');
  const sectorChallenge = document.getElementById('sectorBriefChallenge');
  const sectorSolution = document.getElementById('sectorBriefSolution');
  const sectorCompliance = document.getElementById('sectorBriefCompliance');
  const sectorImg = document.getElementById('sectorBriefImg');

  if (sectorCards.length && sectorTitle) {
    sectorCards.forEach((card) => {
      card.addEventListener('click', () => {
        sectorCards.forEach((c) => c.classList.remove('active'));
        card.classList.add('active');
        sectorTitle.textContent = card.getAttribute('data-sector-title') || '';
        if (sectorChallenge) sectorChallenge.textContent = card.getAttribute('data-sector-challenge') || '';
        if (sectorSolution) sectorSolution.textContent = card.getAttribute('data-sector-solution') || '';
        if (sectorCompliance) sectorCompliance.textContent = card.getAttribute('data-sector-compliance') || '';
        if (sectorImg && card.getAttribute('data-sector-img')) {
          sectorImg.src = card.getAttribute('data-sector-img');
        }
      });
    });
  }

  // 7. About Timeline Tabs
  const timelineTabs = document.querySelectorAll('.timeline-tab');
  const tlYear = document.getElementById('timelineYear');
  const tlTitle = document.getElementById('timelineTitle');
  const tlCopy = document.getElementById('timelineCopy');
  const tlMetric = document.getElementById('timelineMetric');

  if (timelineTabs.length && tlTitle) {
    timelineTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        timelineTabs.forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');
        if (tlYear) tlYear.textContent = tab.getAttribute('data-year') || '';
        tlTitle.textContent = tab.getAttribute('data-title') || '';
        if (tlCopy) tlCopy.textContent = tab.getAttribute('data-copy') || '';
        if (tlMetric) tlMetric.textContent = tab.getAttribute('data-metric') || '';
      });
    });
  }

  // 8. Resources Modal & FAQ Accordion
  const modal = document.getElementById('caseModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalScope = document.getElementById('modalScope');
  const modalOutcome = document.getElementById('modalOutcome');
  const modalMeta = document.getElementById('modalMeta');

  document.querySelectorAll('[data-modal-title]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!modal) return;
      if (modalTitle) modalTitle.textContent = btn.getAttribute('data-modal-title') || '';
      if (modalScope) modalScope.textContent = btn.getAttribute('data-modal-scope') || '';
      if (modalOutcome) modalOutcome.textContent = btn.getAttribute('data-modal-outcome') || '';
      if (modalMeta) modalMeta.textContent = btn.getAttribute('data-modal-meta') || '';
      modal.classList.add('open');
    });
  });

  if (modal) {
    modal.querySelectorAll('.modal-close').forEach((c) => {
      c.addEventListener('click', () => modal.classList.remove('open'));
    });
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.remove('open');
    });
  }

  document.querySelectorAll('.faq-question').forEach((qBtn) => {
    qBtn.addEventListener('click', () => {
      const item = qBtn.closest('.faq-item');
      if (item) item.classList.toggle('open');
    });
  });

  // 9. Contact Page: Inquiry Type Pills, City Map Switcher & Form Handler
  const inquiryPills = document.querySelectorAll('.inquiry-pill');
  const inquiryTypeInput = document.getElementById('inquiryType');
  const messageTextarea = document.getElementById('message');

  if (inquiryPills.length && inquiryTypeInput) {
    inquiryPills.forEach((pill) => {
      pill.addEventListener('click', () => {
        inquiryPills.forEach((p) => p.classList.remove('active'));
        pill.classList.add('active');
        const type = pill.getAttribute('data-inquiry') || 'General Inquiry';
        inquiryTypeInput.value = type;
        if (messageTextarea && pill.getAttribute('data-placeholder')) {
          messageTextarea.placeholder = pill.getAttribute('data-placeholder');
        }
      });
    });
  }

  const cityButtons = document.querySelectorAll('.city-map-btn');
  const mapFrame = document.getElementById('ksaMapFrame');
  if (cityButtons.length && mapFrame) {
    cityButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        cityButtons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const cityQuery = btn.getAttribute('data-map-query') || 'Riyadh,Saudi+Arabia';
        mapFrame.src = `https://www.google.com/maps?q=${cityQuery}&output=embed`;
      });
    });
  }

  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = contactForm.querySelector('#name')?.value.trim() || 'Partner';
      const type = inquiryTypeInput ? inquiryTypeInput.value : 'Inquiry';
      const refId = `CC-${Math.floor(100000 + Math.random() * 900000)}`;
      formStatus.textContent = `Reference ${refId}: Thank you, ${name}. Your ${type} has been routed to our Riyadh operations desk.`;
      formStatus.classList.add('show');
      contactForm.reset();
    });
  }
});

// 10. Animated Count-Up Stats on Scroll into View
document.addEventListener('DOMContentLoaded', () => {
  const statsSection = document.querySelector('.stats-strip');
  const counters = document.querySelectorAll('.stat-number[data-target]');
  if (!statsSection || !counters.length) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let hasAnimated = false;

  const animateCounters = () => {
    if (hasAnimated) return;
    hasAnimated = true;

    const duration = 1800;
    const startTime = performance.now();

    const step = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Cubic ease-out for smooth deceleration near the target
      const eased = 1 - Math.pow(1 - progress, 3);

      counters.forEach((el) => {
        const target = Number(el.getAttribute('data-target')) || 0;
        const suffix = el.getAttribute('data-suffix') || '';
        const current = Math.round(target * eased);
        el.textContent = `${current}${suffix}`;
      });

      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };

    window.requestAnimationFrame(step);
  };

  if (prefersReducedMotion) return;

  // Initialize counters to 0 before scroll reveal
  counters.forEach((el) => {
    const suffix = el.getAttribute('data-suffix') || '';
    el.textContent = `0${suffix}`;
  });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          animateCounters();
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(statsSection);
  } else {
    animateCounters();
  }
});
