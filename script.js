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

  // Full-Screen Menu Overlay
  const menuToggle = document.getElementById("menu-toggle");
  const menuOverlay = document.getElementById("menu-overlay");
  const drawerClose = document.getElementById("drawer-close");

  const setMenuOpen = (open) => {
    if (!menuOverlay || !menuToggle) return;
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

  // Staggered Scroll Reveals
  document.querySelectorAll(".reveal").forEach((el, index) => {
    const siblings = el.parentElement ? Array.from(el.parentElement.children) : [];
    const pos = siblings.indexOf(el);
    const delay = Math.min(Math.max(pos >= 0 ? pos : index, 0) * 70, 280);
    el.style.setProperty("--reveal-delay", `${delay}ms`);
  });

  const revealTargets = document.querySelectorAll(".reveal");
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealTargets.forEach((el) => el.classList.add("is-visible"));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );
    revealTargets.forEach((el) => observer.observe(el));
  }

  // Scroll progress bar & navbar surface adaptation
  const progressBar = document.getElementById("scroll-progress");
  const siteNav = document.getElementById("site-nav");
  const footerSection = document.getElementById("contact");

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
  };

  window.addEventListener("scroll", () => updateScrollVisuals(window.scrollY), { passive: true });
  window.addEventListener("resize", () => updateScrollVisuals(window.scrollY), { passive: true });
  updateScrollVisuals(window.scrollY);

  // Smooth anchor scrolling
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;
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

  // Portfolio category filtering
  const filterButtons = document.querySelectorAll(".filter-btn");
  const workCards = document.querySelectorAll(".work-card");
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      filterButtons.forEach((btn) => {
        btn.classList.remove("is-active");
        btn.setAttribute("aria-selected", "false");
      });
      button.classList.add("is-active");
      button.setAttribute("aria-selected", "true");

      workCards.forEach((card) => {
        const matches = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !matches);
      });
    });
  });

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

  // Smooth Magnetic Hover + Click Transition for Experience Case Study Buttons
  document.querySelectorAll(".magnetic-btn").forEach((btn) => {
    if (prefersReducedMotion) return;

    const resetMagnet = () => {
      btn.style.setProperty("--tx", "0px");
      btn.style.setProperty("--ty", "0px");
      btn.classList.remove("is-pressing");
    };

    btn.addEventListener("pointermove", (event) => {
      if (event.pointerType === "touch") return;
      const rect = btn.getBoundingClientRect();
      const relX = event.clientX - rect.left;
      const relY = event.clientY - rect.top;
      const offsetX = (relX - rect.width / 2) * 0.32;
      const offsetY = (relY - rect.height / 2) * 0.42;

      btn.style.setProperty("--tx", `${offsetX.toFixed(2)}px`);
      btn.style.setProperty("--ty", `${offsetY.toFixed(2)}px`);
      btn.style.setProperty("--mx", `${((relX / rect.width) * 100).toFixed(1)}%`);
      btn.style.setProperty("--my", `${((relY / rect.height) * 100).toFixed(1)}%`);
    });

    btn.addEventListener("pointerdown", (event) => {
      const rect = btn.getBoundingClientRect();
      const relX = event.clientX ? event.clientX - rect.left : rect.width / 2;
      const relY = event.clientY ? event.clientY - rect.top : rect.height / 2;
      btn.style.setProperty("--rx", `${relX.toFixed(1)}px`);
      btn.style.setProperty("--ry", `${relY.toFixed(1)}px`);
      btn.classList.add("is-pressing");
    });

    btn.addEventListener("pointerup", () => btn.classList.remove("is-pressing"));
    btn.addEventListener("pointerleave", resetMagnet);
    btn.addEventListener("pointercancel", resetMagnet);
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
    });
  }
});
