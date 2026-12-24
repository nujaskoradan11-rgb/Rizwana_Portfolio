const PROJECT_DETAILS = {
  ecopark: {
    role: "Digital Marketer",
    title: "900 Kandi Ecopark",
    summary:
      "Worked as Digital Marketing Executive at 900 Kandi Ecopark's Head Office in Kalpetta, scaling brand visibility and inbound customer enquiries.",
    bullets: [
      "Drove major organic page growth with viral reel reach reaching 1.1M+ views.",
      "Executed seasonal promotional campaigns such as the Monsoon Offer (51.2K views).",
      "Generated consistent leads and enquiries through strategic digital marketing and ad campaigns."
    ]
  },
  melissa: {
    role: "Social Media Manager",
    title: "Melissa Boutique",
    summary:
      "Managed the Instagram presence for Melissa Boutique (Wayanad, Kerala), turning a boutique feed into a high-growth digital storefront.",
    bullets: [
      "Grew Instagram followers from 668 (177 posts) to 1,610 (184 posts) — a +141% increase.",
      "Improved bio positioning, location clarity, and DM order conversion flow.",
      "Built consistent content themes tailored to casual, party wear, and western fashion."
    ]
  },
  "beebyt-smm": {
    role: "Digital Marketing Intern & Social Media Management",
    title: "Beebyt Learning Hub — Social Media",
    summary:
      "Managed multi-platform social accounts using Meta Business Suite and Buffer while supporting paid advertising and video content production.",
    bullets: [
      "Planned and scheduled consistent content calendars via Meta Business Suite and Buffer.",
      "Tracked basic analytics to improve audience engagement and posting performance.",
      "Assisted with Meta Ads campaigns and presented educational & marketing reels."
    ]
  },
  "beebyt-design": {
    role: "Graphic Designer",
    title: "Beebyt Learning Hub — Creative Folio",
    summary:
      "Designed brand-aligned social media and digital marketing visuals across product promotions, typography compositions, and lifestyle campaigns.",
    bullets: [
      "Created social posters and visual campaigns (Closure, Festival de Batons, Sprite Refresh, London Travel).",
      "Balanced bold typography, color contrast, and product framing to improve feed engagement.",
      "Delivered creatives using Adobe Photoshop and Canva tailored to platform dimensions."
    ]
  },
  "ai-video": {
    role: "AI Content & Reels Strategy",
    title: "AI Video Creation",
    summary:
      "Produced trending AI-generated storytelling videos engineered for short-form social feeds to capture attention and accelerate follower growth.",
    bullets: [
      "Crafted engaging character-driven AI short videos with strong opening hooks.",
      "Increased audience watch time, shareability, and profile visits.",
      "Aligned trending AI visual formats with brand storytelling goals."
    ]
  }
};

document.addEventListener("DOMContentLoaded", () => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Footer year
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Live India (IST) Clock in Hero
  const clockEl = document.getElementById("live-clock");
  const updateClock = () => {
    if (!clockEl) return;
    try {
      const formatted = new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
      }).format(new Date());
      clockEl.textContent = `${formatted} IST`;
    } catch {
      clockEl.textContent = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    }
  };
  updateClock();
  setInterval(updateClock, 15000);

  // Origin-Aware Full-Screen Menu Overlay (grows smoothly out of the menu button)
  const menuToggle = document.getElementById("menu-toggle");
  const menuOverlay = document.getElementById("menu-overlay");
  const drawerClose = document.getElementById("drawer-close");

  if (menuOverlay) {
    menuOverlay.querySelectorAll(".overlay-link").forEach((link, idx) => {
      link.style.setProperty("--item-idx", String(idx));
    });
  }

  const updateMenuOrigin = () => {
    if (!menuOverlay || !menuToggle) return;
    const rect = menuToggle.getBoundingClientRect();
    const ox = rect.left + rect.width / 2;
    const oy = rect.top + rect.height / 2;
    const maxRadius = Math.hypot(
      Math.max(ox, window.innerWidth - ox),
      Math.max(oy, window.innerHeight - oy)
    ) + 32;

    menuOverlay.style.setProperty("--menu-ox", `${ox.toFixed(1)}px`);
    menuOverlay.style.setProperty("--menu-oy", `${oy.toFixed(1)}px`);
    menuOverlay.style.setProperty("--menu-radius", `${maxRadius.toFixed(1)}px`);
  };

  const setMenuOpen = (open) => {
    if (!menuOverlay || !menuToggle) return;
    updateMenuOrigin();
    menuOverlay.classList.toggle("is-open", open);
    menuOverlay.setAttribute("aria-hidden", String(!open));
    menuToggle.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  };

  if (menuToggle) menuToggle.addEventListener("click", () => setMenuOpen(true));
  if (drawerClose) drawerClose.addEventListener("click", () => setMenuOpen(false));
  if (menuOverlay) {
    menuOverlay.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });
  }

  // Skeleton Handoff Shimmer Reveal (Shimmer itself reveals content)
  const skeletonTargets = document.querySelectorAll(
    ".about-photo-wrap, .about-details, .brand-logos-strip, .exp-row, .edu-card, .work-card, .service-item, .faq-cta-box"
  );

  const createSkeletonLayer = () => {
    const layer = document.createElement("div");
    layer.className = "skel-layer";
    layer.setAttribute("aria-hidden", "true");
    layer.innerHTML =
      '<div class="skel-bone skel-bone--sm"></div>' +
      '<div class="skel-bone skel-bone--lg"></div>' +
      '<div class="skel-bone skel-bone--md"></div>' +
      '<div class="skel-sweep"></div>';
    return layer;
  };

  if (!prefersReducedMotion) {
    skeletonTargets.forEach((el) => {
      el.classList.add("skel-card");
      el.appendChild(createSkeletonLayer());
    });
  }

  const triggerSkeletonHandoff = (el, delayMs = 0) => {
    if (prefersReducedMotion || !el.classList.contains("skel-card")) {
      el.classList.add("is-visible");
      return;
    }

    el.style.setProperty("--reveal-delay", `${delayMs}ms`);
    el.classList.remove("is-settled", "is-visible", "is-handing-off");
    void el.offsetWidth;
    el.classList.add("is-handing-off");

    clearTimeout(el._skelTimer);
    el._skelTimer = setTimeout(() => {
      el.classList.add("is-visible", "is-settled");
      el.classList.remove("is-handing-off");
    }, delayMs + 680);
  };

  // Staggered Scroll Reveals & Skeleton Handoff Observer
  document.querySelectorAll(".reveal").forEach((el, index) => {
    const siblings = el.parentElement ? Array.from(el.parentElement.children) : [];
    const pos = siblings.indexOf(el);
    const delay = Math.min(Math.max(pos >= 0 ? pos : index, 0) * 65, 240);
    el.style.setProperty("--reveal-delay", `${delay}ms`);
  });

  const revealTargets = document.querySelectorAll(".reveal");
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealTargets.forEach((el) => el.classList.add("is-visible", "is-settled"));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const target = entry.target;
            if (target.classList.contains("skel-card")) {
              const delayVal = parseInt(getComputedStyle(target).getPropertyValue("--reveal-delay") || "0", 10) || 0;
              triggerSkeletonHandoff(target, delayVal);
            } else {
              target.classList.add("is-visible");
            }
            observer.unobserve(target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );
    revealTargets.forEach((el) => observer.observe(el));
  }

  // Elastic Tab Pill Glide System (front edge moves first, back edge catches up)
  const glideContainers = Array.from(document.querySelectorAll("[data-glide-tabs]"));

  const positionGlidePill = (container, targetEl, instant = false) => {
    const pill = container.querySelector(".glide-pill");
    if (!pill || !targetEl || container.offsetParent === null) return;

    const items = Array.from(container.querySelectorAll(".tab-glide__item"));
    const targetIndex = items.indexOf(targetEl);
    if (targetIndex === -1) return;

    const prevIndex = typeof container._glideIndex === "number" ? container._glideIndex : targetIndex;
    const targetLeft = targetEl.offsetLeft;
    const targetRight = Math.max(0, container.clientWidth - (targetEl.offsetLeft + targetEl.offsetWidth));
    const targetTop = targetEl.offsetTop;
    const targetHeight = targetEl.offsetHeight;

    items.forEach((item) => {
      const active = item === targetEl;
      item.classList.toggle("is-active", active);
      if (item.hasAttribute("aria-selected")) item.setAttribute("aria-selected", String(active));
      if (item.hasAttribute("aria-checked")) item.setAttribute("aria-checked", String(active));
    });

    if (instant || prefersReducedMotion || prevIndex === targetIndex) {
      pill.style.transition = "none";
      pill.style.left = `${targetLeft}px`;
      pill.style.right = `${targetRight}px`;
      pill.style.top = `${targetTop}px`;
      pill.style.height = `${targetHeight}px`;
      void pill.offsetWidth;
    } else if (targetIndex > prevIndex) {
      // Moving right: right (front) edge leaps first, left (back) edge catches up
      pill.style.transition =
        "right 220ms cubic-bezier(0.22, 1, 0.36, 1) 0ms, " +
        "left 430ms cubic-bezier(0.22, 1, 0.36, 1) 90ms, " +
        "top 320ms cubic-bezier(0.22, 1, 0.36, 1), " +
        "height 320ms cubic-bezier(0.22, 1, 0.36, 1), " +
        "background-color 250ms ease";
      pill.style.left = `${targetLeft}px`;
      pill.style.right = `${targetRight}px`;
      pill.style.top = `${targetTop}px`;
      pill.style.height = `${targetHeight}px`;
    } else {
      // Moving left: left (front) edge leaps first, right (back) edge catches up
      pill.style.transition =
        "left 220ms cubic-bezier(0.22, 1, 0.36, 1) 0ms, " +
        "right 430ms cubic-bezier(0.22, 1, 0.36, 1) 90ms, " +
        "top 320ms cubic-bezier(0.22, 1, 0.36, 1), " +
        "height 320ms cubic-bezier(0.22, 1, 0.36, 1), " +
        "background-color 250ms ease";
      pill.style.left = `${targetLeft}px`;
      pill.style.right = `${targetRight}px`;
      pill.style.top = `${targetTop}px`;
      pill.style.height = `${targetHeight}px`;
    }

    container._glideIndex = targetIndex;
  };

  const syncAllGlidePills = () => {
    glideContainers.forEach((container) => {
      const activeItem = container.querySelector(".tab-glide__item.is-active") || container.querySelector(".tab-glide__item");
      if (activeItem) positionGlidePill(container, activeItem, true);
    });
  };

  syncAllGlidePills();
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(syncAllGlidePills);
  }

  // Scroll progress bar, navbar contrast & nav Tab Pill Glide scroll-spy
  const progressBar = document.getElementById("scroll-progress");
  const siteNav = document.getElementById("site-nav");
  const footerSection = document.getElementById("contact");
  const navGlide = document.querySelector("[data-nav-glide]");
  const trackedSections = ["about", "experience", "education", "portfolio", "services", "contact"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  let navGlideLockUntil = 0;

  const clamp = (val, min, max) => Math.min(Math.max(val, min), max);
  const getMaxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

  const updateScrollVisuals = (scrollY) => {
    const maxScroll = getMaxScroll();
    const docProgress = maxScroll > 0 ? clamp(scrollY / maxScroll, 0, 1) : 0;

    if (progressBar) {
      progressBar.style.transform = `scaleX(${docProgress})`;
    }

    if (siteNav) {
      siteNav.classList.toggle("is-scrolled", scrollY > 40);
      if (footerSection) {
        const footerTop = footerSection.getBoundingClientRect().top;
        siteNav.classList.toggle("is-over-dark", footerTop <= 56);
      }
    }

    if (navGlide && Date.now() > navGlideLockUntil && trackedSections.length) {
      const marker = scrollY + 200;
      let activeId = trackedSections[0].id;
      trackedSections.forEach((sec) => {
        if (marker >= sec.offsetTop) activeId = sec.id;
      });
      if (scrollY + window.innerHeight >= document.documentElement.scrollHeight - 40) {
        activeId = "contact";
      }
      const targetNavBtn = navGlide.querySelector(`[data-section="${activeId}"]`);
      if (targetNavBtn && !targetNavBtn.classList.contains("is-active")) {
        positionGlidePill(navGlide, targetNavBtn, false);
      }
    }
  };

  window.addEventListener("scroll", () => updateScrollVisuals(window.scrollY), { passive: true });
  window.addEventListener(
    "resize",
    () => {
      updateScrollVisuals(window.scrollY);
      syncAllGlidePills();
    },
    { passive: true }
  );
  updateScrollVisuals(window.scrollY);

  // Smooth anchor scrolling (with instant Tab Pill Glide trigger on nav items)
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;
      if (navGlide && anchor.closest("[data-nav-glide]")) {
        navGlideLockUntil = Date.now() + 850;
        positionGlidePill(navGlide, anchor, false);
      }
      if (href === "#hero" || href === "#top") {
        event.preventDefault();
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
        return;
      }
      const target = document.querySelector(href);
      if (target) {
        event.preventDefault();
        const headerOffset = 66;
        const y = target.getBoundingClientRect().top + window.scrollY - headerOffset;
        window.scrollTo({ top: y, behavior: prefersReducedMotion ? "auto" : "smooth" });
      }
    });
  });

  // Experience company filter (Tab Pill Glide + Skeleton Handoff)
  const expFilterContainer = document.querySelector(".exp-filter");
  const expRows = document.querySelectorAll(".exp-row[data-exp-company]");
  if (expFilterContainer) {
    expFilterContainer.querySelectorAll(".exp-filter-btn").forEach((button) => {
      button.addEventListener("click", () => {
        const company = button.dataset.expFilter;
        positionGlidePill(expFilterContainer, button, false);
        let visibleIdx = 0;
        expRows.forEach((row) => {
          const matches = company === "all" || row.dataset.expCompany === company;
          row.classList.toggle("is-hidden", !matches);
          if (matches) {
            triggerSkeletonHandoff(row, visibleIdx * 55);
            visibleIdx += 1;
          }
        });
      });
    });
  }

  // Portfolio category filtering (Tab Pill Glide + Skeleton Handoff)
  const filterContainer = document.querySelector(".filter-bar");
  const workCards = document.querySelectorAll(".work-card");
  if (filterContainer) {
    filterContainer.querySelectorAll(".filter-btn").forEach((button) => {
      button.addEventListener("click", () => {
        const filter = button.dataset.filter;
        positionGlidePill(filterContainer, button, false);
        let visibleIdx = 0;
        workCards.forEach((card) => {
          const matches = filter === "all" || card.dataset.category === filter;
          card.classList.toggle("is-hidden", !matches);
          if (matches) {
            triggerSkeletonHandoff(card, visibleIdx * 55);
            visibleIdx += 1;
          }
        });
      });
    });
  }

  // Contact Form Service Selector (Tab Pill Glide)
  const serviceContainer = document.querySelector(".service-glide");
  const serviceInput = document.getElementById("service");
  if (serviceContainer && serviceInput) {
    serviceContainer.querySelectorAll(".service-glide-btn").forEach((button) => {
      button.addEventListener("click", () => {
        positionGlidePill(serviceContainer, button, false);
        serviceInput.value = button.dataset.serviceVal || button.textContent.trim();
      });
    });
  }

  // FAQ Accordion
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach((item) => {
    const questionBtn = item.querySelector(".faq-question");
    if (!questionBtn) return;

    questionBtn.addEventListener("click", () => {
      const willOpen = !item.classList.contains("is-open");
      faqItems.forEach((other) => {
        other.classList.remove("is-open");
        const otherBtn = other.querySelector(".faq-question");
        if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
      });

      if (willOpen) {
        item.classList.add("is-open");
        questionBtn.setAttribute("aria-expanded", "true");
      }
    });
  });

  // Global Smooth Magnetic Hover & Click Physics
  document.querySelectorAll(".magnetic-btn, .magnetic-el").forEach((el) => {
    if (prefersReducedMotion) return;

    const isLarge = el.classList.contains("bracket-btn");
    const strengthX = isLarge ? 0.16 : 0.3;
    const strengthY = isLarge ? 0.24 : 0.38;

    const resetMagnet = () => {
      el.style.setProperty("--tx", "0px");
      el.style.setProperty("--ty", "0px");
      el.classList.remove("is-pressing");
    };

    el.addEventListener("pointermove", (event) => {
      if (event.pointerType === "touch") return;
      const rect = el.getBoundingClientRect();
      const relX = event.clientX - rect.left;
      const relY = event.clientY - rect.top;
      const offsetX = (relX - rect.width / 2) * strengthX;
      const offsetY = (relY - rect.height / 2) * strengthY;

      el.style.setProperty("--tx", `${offsetX.toFixed(2)}px`);
      el.style.setProperty("--ty", `${offsetY.toFixed(2)}px`);
      el.style.setProperty("--mx", `${((relX / rect.width) * 100).toFixed(1)}%`);
      el.style.setProperty("--my", `${((relY / rect.height) * 100).toFixed(1)}%`);
    });

    el.addEventListener("pointerdown", (event) => {
      const rect = el.getBoundingClientRect();
      const relX = event.clientX ? event.clientX - rect.left : rect.width / 2;
      const relY = event.clientY ? event.clientY - rect.top : rect.height / 2;
      el.style.setProperty("--rx", `${relX.toFixed(1)}px`);
      el.style.setProperty("--ry", `${relY.toFixed(1)}px`);
      el.classList.add("is-pressing");
    });

    el.addEventListener("pointerup", () => {
      el.classList.remove("is-pressing");
      if (!el.classList.contains("exp-case-btn")) {
        el.classList.add("is-clicking");
        setTimeout(() => el.classList.remove("is-clicking"), 220);
      }
    });

    el.addEventListener("pointerleave", resetMagnet);
    el.addEventListener("pointercancel", resetMagnet);
  });

  // Case study modal
  const modal = document.getElementById("project-modal");
  const modalClose = document.getElementById("modal-close");
  const modalRole = document.getElementById("modal-role");
  const modalTitle = document.getElementById("modal-title");
  const modalSummary = document.getElementById("modal-summary");
  const modalBullets = document.getElementById("modal-bullets");
  const modalCta = document.getElementById("modal-cta");

  const closeModal = () => {
    if (modal) {
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }
  };

  const openProjectModal = (projectKey) => {
    const data = PROJECT_DETAILS[projectKey];
    if (!data || !modal) return;

    modalRole.textContent = data.role;
    modalTitle.textContent = data.title;
    modalSummary.textContent = data.summary;
    modalBullets.innerHTML = "";
    data.bullets.forEach((text) => {
      const li = document.createElement("li");
      li.textContent = text;
      modalBullets.appendChild(li);
    });

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  document.querySelectorAll("[data-project]").forEach((trigger) => {
    trigger.addEventListener("click", (event) => {
      const projectKey = trigger.dataset.project;
      if (!projectKey) return;

      if (trigger.classList.contains("magnetic-btn") && !prefersReducedMotion) {
        const rect = trigger.getBoundingClientRect();
        const clickX = event.clientX ? event.clientX - rect.left : rect.width / 2;
        const clickY = event.clientY ? event.clientY - rect.top : rect.height / 2;
        trigger.style.setProperty("--rx", `${clickX.toFixed(1)}px`);
        trigger.style.setProperty("--ry", `${clickY.toFixed(1)}px`);

        const ripple = document.createElement("span");
        ripple.className = "magnetic-btn__ripple";
        trigger.appendChild(ripple);

        trigger.classList.remove("is-pressing");
        trigger.classList.add("is-clicking");

        setTimeout(() => {
          trigger.classList.remove("is-clicking");
          ripple.remove();
          openProjectModal(projectKey);
        }, 180);
      } else {
        openProjectModal(projectKey);
      }
    });
  });

  if (modalClose) modalClose.addEventListener("click", closeModal);
  if (modalCta) modalCta.addEventListener("click", closeModal);
  if (modal) {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) closeModal();
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (modal && modal.classList.contains("is-open")) closeModal();
      if (menuOverlay && menuOverlay.classList.contains("is-open")) setMenuOpen(false);
    }
  });

  // Copy contact details
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.dataset.copy;
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        const original = btn.textContent;
        btn.textContent = "Copied!";
        setTimeout(() => {
          btn.textContent = original;
        }, 1600);
      } catch {
        btn.textContent = value;
      }
    });
  });

  // Contact form mailto launcher
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");
  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const service = document.getElementById("service").value;
      const message = document.getElementById("message").value.trim();

      const subject = encodeURIComponent(`Portfolio Inquiry: ${service} — from ${name}`);
      const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\nService Needed: ${service}\n\nMessage:\n${message}`
      );

      window.location.href = `mailto:riswana.info916@gmail.com?subject=${subject}&body=${body}`;
      formStatus.textContent = "Opening your email app to send this message to riswana.info916@gmail.com.";
      contactForm.reset();
      if (serviceContainer && serviceInput) {
        const firstServiceBtn = serviceContainer.querySelector(".service-glide-btn");
        if (firstServiceBtn) {
          positionGlidePill(serviceContainer, firstServiceBtn, false);
          serviceInput.value = firstServiceBtn.dataset.serviceVal || "Social Media Marketing & Management";
        }
      }
    });
  }
});
