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

  // Cinematic Apple-style staggered reveals
  const revealTargets = [
    ...document.querySelectorAll("[data-reveal]"),
    ...document.querySelectorAll(".section-head"),
    ...document.querySelectorAll(".card")
  ];

  revealTargets.forEach((el, index) => {
    el.classList.add("reveal");
    if (el.dataset.reveal === "hero") {
      el.classList.add("reveal--hero");
      el.style.setProperty("--reveal-delay", "60ms");
    } else if (el.dataset.reveal === "hero-card") {
      el.classList.add("reveal--hero-card");
      el.style.setProperty("--reveal-delay", "180ms");
    } else {
      const siblingIndex = el.parentElement
        ? Array.from(el.parentElement.children).indexOf(el)
        : index;
      const delay = Math.min(Math.max(siblingIndex, 0) * 90, 360);
      el.style.setProperty("--reveal-delay", `${delay}ms`);
    }
  });

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealTargets.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -48px 0px" }
    );

    revealTargets.forEach((el) => revealObserver.observe(el));
  }

  // Mobile navigation toggle
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!expanded));
      navLinks.classList.toggle("is-open");
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Smooth Apple-style inertia scroll, anchor easing, parallax & active nav
  const modal = document.getElementById("project-modal");
  const progressBar = document.getElementById("scroll-progress");
  const topGlow = document.querySelector(".ambient-glow--top");
  const bottomGlow = document.querySelector(".ambient-glow--bottom");
  const heroContent = document.querySelector(".hero-content");
  const heroCard = document.querySelector(".hero-card");
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const navAnchors = Array.from(document.querySelectorAll(".nav-links a[href^='#']"));

  const clamp = (val, min, max) => Math.min(Math.max(val, min), max);
  const getMaxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

  let currentScroll = window.scrollY;
  let targetScroll = window.scrollY;
  let isAnimatingScroll = false;

  const updateScrollVisuals = (scrollY) => {
    const maxScroll = getMaxScroll();
    const progress = maxScroll > 0 ? clamp(scrollY / maxScroll, 0, 1) : 0;

    if (progressBar) {
      progressBar.style.transform = `scaleX(${progress})`;
    }

    if (!prefersReducedMotion) {
      if (topGlow) {
        topGlow.style.transform = `translate3d(0, ${scrollY * 0.14}px, 0)`;
      }
      if (bottomGlow) {
        bottomGlow.style.transform = `translate3d(0, ${-scrollY * 0.1}px, 0)`;
      }

      const heroProgress = clamp(scrollY / 650, 0, 1);
      if (heroContent && heroContent.classList.contains("is-visible")) {
        if (scrollY > 8) heroContent.classList.add("is-settled");
        heroContent.style.transform = `translate3d(0, ${heroProgress * 28}px, 0) scale(${1 - heroProgress * 0.03})`;
        heroContent.style.opacity = String(1 - heroProgress * 0.45);
      }
      if (heroCard && heroCard.classList.contains("is-visible")) {
        if (scrollY > 8) heroCard.classList.add("is-settled");
        heroCard.style.transform = `translate3d(0, ${heroProgress * 44}px, 0) scale(${1 - heroProgress * 0.04})`;
        heroCard.style.opacity = String(1 - heroProgress * 0.35);
      }
    }

    // Highlight active section in nav
    const marker = scrollY + 180;
    let activeId = "";
    sections.forEach((sec) => {
      if (marker >= sec.offsetTop) {
        activeId = sec.id;
      }
    });
    navAnchors.forEach((anchor) => {
      anchor.classList.toggle("is-active", anchor.getAttribute("href") === `#${activeId}`);
    });
  };

  const renderSmoothScroll = () => {
    const diff = targetScroll - currentScroll;
    if (Math.abs(diff) < 0.45) {
      currentScroll = targetScroll;
      window.scrollTo(0, currentScroll);
      updateScrollVisuals(currentScroll);
      isAnimatingScroll = false;
      return;
    }

    currentScroll += diff * 0.085;
    window.scrollTo(0, currentScroll);
    updateScrollVisuals(currentScroll);
    requestAnimationFrame(renderSmoothScroll);
  };

  const scrollToSmooth = (destinationY) => {
    const clampedY = clamp(destinationY, 0, getMaxScroll());
    if (prefersReducedMotion) {
      window.scrollTo(0, clampedY);
      updateScrollVisuals(clampedY);
      return;
    }
    targetScroll = clampedY;
    if (!isAnimatingScroll) {
      isAnimatingScroll = true;
      currentScroll = window.scrollY;
      requestAnimationFrame(renderSmoothScroll);
    }
  };

  if (!prefersReducedMotion) {
    window.addEventListener(
      "wheel",
      (event) => {
        if (event.ctrlKey || (modal && modal.classList.contains("is-open"))) return;
        event.preventDefault();
        if (!isAnimatingScroll) {
          currentScroll = window.scrollY;
          targetScroll = window.scrollY;
        }
        targetScroll = clamp(targetScroll + event.deltaY * 1.05, 0, getMaxScroll());
        if (!isAnimatingScroll) {
          isAnimatingScroll = true;
          requestAnimationFrame(renderSmoothScroll);
        }
      },
      { passive: false }
    );
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!isAnimatingScroll) {
        currentScroll = window.scrollY;
        targetScroll = window.scrollY;
        updateScrollVisuals(window.scrollY);
      }
    },
    { passive: true }
  );

  // Eased anchor link scrolling
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;
      if (href === "#top") {
        event.preventDefault();
        scrollToSmooth(0);
        return;
      }
      const target = document.querySelector(href);
      if (target) {
        event.preventDefault();
        const headerOffset = 78;
        const y = target.getBoundingClientRect().top + window.scrollY - headerOffset;
        scrollToSmooth(y);
      }
    });
  });

  updateScrollVisuals(window.scrollY);

  // Project category filtering
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      filterButtons.forEach((btn) => {
        btn.classList.remove("is-active");
        btn.setAttribute("aria-selected", "false");
      });
      button.classList.add("is-active");
      button.setAttribute("aria-selected", "true");

      projectCards.forEach((card) => {
        const matches = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !matches);
      });
    });
  });

  // Case study modal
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

  document.querySelectorAll("[data-project]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const data = PROJECT_DETAILS[trigger.dataset.project];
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
    if (event.key === "Escape" && modal && modal.classList.contains("is-open")) {
      closeModal();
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
