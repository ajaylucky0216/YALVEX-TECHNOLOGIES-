/* ==========================================================================
   YALVEX TECHNOLOGIES PRIVATE LIMITED — Interactive Motion & Logic Engine
   ========================================================================== */

(() => {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const CONTACT_EMAIL = "yalvextechnologiesprivatelimit@gmail.com";

  /* ------------------------------------------------------------------------
     1. Preloader & Initial Hero Reveal
     ------------------------------------------------------------------------ */
  const preloader = document.getElementById("preloader");
  const finishLoad = () => {
    document.body.classList.add("loaded");
    if (preloader) preloader.classList.add("done");
  };

  if (prefersReducedMotion) {
    finishLoad();
  } else {
    window.addEventListener("load", () => {
      setTimeout(finishLoad, 950);
    });
    // Fallback so preloader can never hang
    setTimeout(finishLoad, 2200);
  }

  /* ------------------------------------------------------------------------
     2. Sticky Navbar, Scroll Progress & Liquid Nav Pill Scroll-Spy
     ------------------------------------------------------------------------ */
  const navbar = document.getElementById("navbar");
  const scrollProgress = document.getElementById("scrollProgress");
  const desktopNav = document.getElementById("desktopNav");
  const navPill = document.getElementById("navPill");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sections = navLinks
    .map((link) => document.getElementById(link.dataset.section))
    .filter(Boolean);

  function positionNavPill(activeLink) {
    if (!navPill || !desktopNav || !activeLink) return;
    const navRect = desktopNav.getBoundingClientRect();
    const linkRect = activeLink.getBoundingClientRect();
    if (navRect.width === 0) return;
    navPill.style.width = `${linkRect.width}px`;
    navPill.style.transform = `translateX(${linkRect.left - navRect.left - 5}px)`;
  }

  function updateScrollState() {
    const y = window.scrollY;
    if (navbar) navbar.classList.toggle("scrolled", y > 40);

    if (scrollProgress) {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const pct = Math.min(100, Math.max(0, (y / maxScroll) * 100));
      scrollProgress.style.width = `${pct}%`;
    }

    // Active section scroll-spy
    const triggerY = y + window.innerHeight * 0.34;
    let currentId = "home";
    for (const sec of sections) {
      if (sec.offsetTop <= triggerY) {
        currentId = sec.id;
      }
    }
    let activeLink = null;
    navLinks.forEach((link) => {
      const isActive = link.dataset.section === currentId;
      link.classList.toggle("active", isActive);
      if (isActive) activeLink = link;
    });
    positionNavPill(activeLink);

    // Scroll-linked SVG Delivery Process Line
    updateProcessLine();
  }

  window.addEventListener("scroll", updateScrollState, { passive: true });
  window.addEventListener("resize", () => {
    const active = document.querySelector(".nav-link.active");
    positionNavPill(active);
  });
  setTimeout(updateScrollState, 120);

  // Mobile Menu Drawer
  const navToggle = document.getElementById("navToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");

  function setMenuOpen(open) {
    if (!navToggle || !mobileDrawer) return;
    navToggle.classList.toggle("open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    mobileDrawer.classList.toggle("open", open);
    mobileDrawer.setAttribute("aria-hidden", String(!open));
    document.body.classList.toggle("locked", open);
  }

  navToggle?.addEventListener("click", () => {
    const isOpen = !mobileDrawer.classList.contains("open");
    setMenuOpen(isOpen);
  });

  mobileDrawer?.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => setMenuOpen(false));
  });

  /* ------------------------------------------------------------------------
     3. Interactive Hero Canvas: Dual Cyan/Purple Ribbon Waves + Constellation
     ------------------------------------------------------------------------ */
  const heroCanvas = document.getElementById("heroCanvas");
  if (heroCanvas && !prefersReducedMotion) {
    const ctx = heroCanvas.getContext("2d");
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let pointer = { x: 0.5, y: 0.5, active: false };
    let particles = [];
    let rafId = 0;
    let time = 0;

    function initCanvas() {
      const rect = heroCanvas.parentElement.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      heroCanvas.width = Math.floor(width * dpr);
      heroCanvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(62, Math.max(28, Math.floor(width / 24)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.42,
        vy: (Math.random() - 0.5) * 0.42,
        r: Math.random() * 2 + 0.9,
        hue: Math.random() > 0.35 ? "16, 220, 247" : "159, 7, 238",
      }));
    }

    function drawRibbon(baseYRatio, amplitude, freq, speed, phase, colorStops, lineWidth, alpha) {
      ctx.save();
      ctx.beginPath();
      const baseY = height * baseYRatio + (pointer.y - 0.5) * 28;
      const steps = 64;
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const x = t * width;
        const wave =
          Math.sin(t * Math.PI * freq + time * speed + phase) * amplitude +
          Math.cos(t * Math.PI * (freq * 0.55) - time * (speed * 0.7)) * (amplitude * 0.42);
        const y = baseY - t * height * 0.14 + wave;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      const grad = ctx.createLinearGradient(0, 0, width, 0);
      colorStops.forEach(([stop, col]) => grad.addColorStop(stop, col));
      ctx.strokeStyle = grad;
      ctx.lineWidth = lineWidth;
      ctx.globalAlpha = alpha;
      ctx.stroke();
      ctx.restore();
    }

    function animate() {
      time += 0.012;
      ctx.clearRect(0, 0, width, height);

      // Sweeping orbital logo-inspired ribbons
      drawRibbon(0.84, 26, 2.2, 1.0, 0, [
        [0, "rgba(8,122,236,0.05)"],
        [0.45, "rgba(16,220,247,0.85)"],
        [0.85, "rgba(159,7,238,0.65)"],
        [1, "rgba(192,38,211,0.1)"],
      ], 2.2, 0.55);

      drawRibbon(0.89, 20, 1.8, 0.85, 1.2, [
        [0, "rgba(159,7,238,0.05)"],
        [0.4, "rgba(8,122,236,0.7)"],
        [0.78, "rgba(159,7,238,0.85)"],
        [1, "rgba(16,220,247,0.15)"],
      ], 1.6, 0.42);

      drawRibbon(0.79, 16, 2.6, 1.2, 2.4, [
        [0, "rgba(255,255,255,0)"],
        [0.5, "rgba(110,240,255,0.45)"],
        [1, "rgba(159,7,238,0)"],
      ], 1.0, 0.45);

      // Constellation nodes + connecting edges
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        if (p.y > height + 10) p.y = -10;

        // Subtle pointer attraction
        if (pointer.active) {
          const px = pointer.x * width;
          const py = pointer.y * height;
          const dx = px - p.x;
          const dy = py - p.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 150 && dist > 1) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(px, py);
            ctx.strokeStyle = `rgba(16, 220, 247, ${(1 - dist / 150) * 0.22})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 126) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(110, 240, 255, ${(1 - dist / 126) * 0.14})`;
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.hue}, 0.72)`;
        ctx.fill();
      }

      rafId = requestAnimationFrame(animate);
    }

    initCanvas();
    animate();

    window.addEventListener("resize", initCanvas);
    heroCanvas.parentElement.addEventListener("pointermove", (e) => {
      const rect = heroCanvas.parentElement.getBoundingClientRect();
      pointer.x = (e.clientX - rect.left) / rect.width;
      pointer.y = (e.clientY - rect.top) / rect.height;
      pointer.active = true;
    });
    heroCanvas.parentElement.addEventListener("pointerleave", () => {
      pointer.active = false;
    });

    // Pause animation when hero is far off-screen to save battery
    const heroObs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          if (!rafId) rafId = requestAnimationFrame(animate);
        } else if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      });
    });
    heroObs.observe(heroCanvas.parentElement);
  }

  /* ------------------------------------------------------------------------
     4. Hero 3D Prism Pointer Parallax + Desktop Cursor Aura
     ------------------------------------------------------------------------ */
  const prismStage = document.getElementById("prismStage");
  const heroVisual = document.getElementById("heroVisual");
  const cursorAura = document.getElementById("cursorAura");
  const isTouch = window.matchMedia("(hover: none)").matches;

  if (!isTouch && !prefersReducedMotion) {
    let auraX = 0, auraY = 0, targetX = 0, targetY = 0, auraMoved = false;

    window.addEventListener("pointermove", (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!auraMoved && cursorAura) {
        auraX = targetX;
        auraY = targetY;
        cursorAura.classList.add("active");
        auraMoved = true;
      }
    }, { passive: true });

    function followAura() {
      auraX += (targetX - auraX) * 0.14;
      auraY += (targetY - auraY) * 0.14;
      if (cursorAura) {
        cursorAura.style.transform = `translate3d(${auraX}px, ${auraY}px, 0) translate(-50%, -50%)`;
      }
      requestAnimationFrame(followAura);
    }
    requestAnimationFrame(followAura);

    if (heroVisual && prismStage) {
      heroVisual.addEventListener("pointermove", (e) => {
        const rect = heroVisual.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        prismStage.style.transform = `rotateY(${x * 16}deg) rotateX(${-y * 14}deg)`;
      });
      heroVisual.addEventListener("pointerleave", () => {
        prismStage.style.transform = "rotateY(0deg) rotateX(0deg)";
      });
    }
  }

  /* ------------------------------------------------------------------------
     5. IntersectionObserver: Distinct Reveals, Counters & Progress Bars
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll("[data-reveal]");
  const revealObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in-view");
        revealObs.unobserve(entry.target);
      });
    },
    { threshold: 0.06, rootMargin: "0px 0px -24px 0px" }
  );
  revealEls.forEach((el) => revealObs.observe(el));

  // Safety sweep on scroll so fast jumps never leave a heading unrevealed
  window.addEventListener("scroll", () => {
    revealEls.forEach((el) => {
      if (el.classList.contains("in-view")) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96 && rect.bottom > 0) {
        el.classList.add("in-view");
        revealObs.unobserve(el);
      }
    });
  }, { passive: true });

  // Stat Counter Roll-up
  const statsStrip = document.getElementById("statsStrip");
  if (statsStrip) {
    const statObs = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        statsStrip.querySelectorAll("[data-count]").forEach((node) => {
          const target = Number(node.dataset.count);
          const suffix = node.dataset.suffix || "";
          if (prefersReducedMotion) {
            node.textContent = `${target}${suffix}`;
            return;
          }
          const duration = 1250;
          const start = performance.now();
          function tick(now) {
            const p = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            node.textContent = `${Math.round(target * eased)}${suffix}`;
            if (p < 1) requestAnimationFrame(tick);
          }
          requestAnimationFrame(tick);
        });
        statObs.disconnect();
      },
      { threshold: 0.3 }
    );
    statObs.observe(statsStrip);
  }

  // Why-Us Animated Capability Bars
  const whyGrid = document.getElementById("whyGrid");
  if (whyGrid) {
    const whyObs = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        whyGrid.querySelectorAll(".why-bar__fill").forEach((bar, i) => {
          setTimeout(() => {
            bar.style.width = bar.dataset.width || "95%";
          }, i * 140);
        });
        whyObs.disconnect();
      },
      { threshold: 0.2 }
    );
    whyObs.observe(whyGrid);
  }

  // Scroll-Linked SVG Delivery Process Line
  const processWrap = document.getElementById("processWrap");
  const processPath = document.getElementById("processPath");
  function updateProcessLine() {
    if (!processWrap || !processPath) return;
    const rect = processWrap.getBoundingClientRect();
    const viewH = window.innerHeight;
    const progress = Math.min(1, Math.max(0, (viewH * 0.85 - rect.top) / (viewH * 0.55 + rect.height * 0.3)));
    processPath.style.strokeDashoffset = String(1000 * (1 - progress));
  }

  /* ------------------------------------------------------------------------
     6. 3D Tilt & Cursor Spotlight Border on Service Cards
     ------------------------------------------------------------------------ */
  if (!isTouch && !prefersReducedMotion) {
    document.querySelectorAll(".tilt-card").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const px = x / rect.width - 0.5;
        const py = y / rect.height - 0.5;
        card.style.setProperty("--mx", `${x}px`);
        card.style.setProperty("--my", `${y}px`);
        card.style.transform = `perspective(900px) rotateX(${-py * 8}deg) rotateY(${px * 9}deg) translateY(-6px)`;
      });
      card.addEventListener("pointerleave", () => {
        card.style.transform = "";
      });
    });

    // Magnetic Buttons
    document.querySelectorAll(".magnetic").forEach((btn) => {
      btn.addEventListener("pointermove", (e) => {
        const rect = btn.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.2;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
        btn.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
      });
      btn.addEventListener("pointerleave", () => {
        btn.style.transform = "";
      });
    });
  }

  /* ------------------------------------------------------------------------
     7. Why Choose Us Interactive Value Toggle
     ------------------------------------------------------------------------ */
  const valueTabs = document.querySelectorAll(".value-tab");
  const valueList = document.getElementById("valueList");
  const tabData = {
    business: [
      "Start Free, Scale Smoothly",
      "Direct Team Communication",
      "Clear Scope & Honest Pricing",
    ],
    tech: [
      "Mobile · Tablet · Desktop Ready",
      "Clean, Maintainable Architecture",
      "AI & API Integration Ready",
    ],
  };

  valueTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      valueTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });
      const items = tabData[tab.dataset.tab] || [];
      if (valueList) {
        valueList.innerHTML = items
          .map(
            (text) => `
              <span class="value-pill">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="m5 12 5 5L20 7"/></svg>
                ${text}
              </span>`
          )
          .join("");
      }
    });
  });

  /* ------------------------------------------------------------------------
     8. Service Detail Slide-Over Drawer
     ------------------------------------------------------------------------ */
  const SERVICES = {
    web: {
      eyebrow: "01 / Service Details",
      title: "Website Development",
      lead: "Corporate websites, landing pages, and web applications engineered for speed, brand consistency, and seamless viewing on mobile, tablet, and desktop.",
      devices: "Mobile · Tablet · Desktop",
      approach: "Responsive & SEO-Ready",
      selectValue: "Website Development",
      deliverables: [
        "Custom UI/UX design aligned with your company logo & brand colors",
        "Responsive frontend architecture with smooth, accessible animations",
        "Performance optimization, clean metadata, and SEO foundations",
        "Contact & enquiry workflows ready for free or custom deployment",
      ],
      tags: ["Corporate Sites", "Landing Pages", "Web Apps", "Portfolios"],
    },
    mobile: {
      eyebrow: "02 / Service Details",
      title: "Mobile App Development",
      lead: "Fast, intuitive Android, iOS, and cross-platform mobile experiences built around real user journeys and reliable backend connectivity.",
      devices: "Android · iOS · Tablet",
      approach: "Smooth & Secure",
      selectValue: "Mobile App Development",
      deliverables: [
        "User flow mapping and clean mobile interface prototyping",
        "Cross-platform or native app engineering for consistent quality",
        "API integration, authentication, notifications, and state handling",
        "Testing across screen sizes and launch readiness guidance",
      ],
      tags: ["Customer Apps", "Business Apps", "Cross-Platform", "UI/UX"],
    },
    software: {
      eyebrow: "03 / Service Details",
      title: "Software Development",
      lead: "Custom software systems, management dashboards, and backend APIs designed to streamline operations and scale alongside your team.",
      devices: "Web · Cloud · Internal Tools",
      approach: "Modular & Scalable",
      selectValue: "Software Development",
      deliverables: [
        "Requirement discovery and scalable system architecture",
        "Custom dashboards, CRMs, portals, and workflow tools",
        "Database design, REST/GraphQL APIs, and third-party integrations",
        "Documentation and post-delivery support & enhancements",
      ],
      tags: ["Admin Portals", "Automation", "APIs", "Enterprise Tools"],
    },
    ai: {
      eyebrow: "04 / Service Details",
      title: "AI Solutions",
      lead: "Practical, high-value AI integrations that automate repetitive work, assist your customers faster, and uncover actionable insights.",
      devices: "Web · Chat · Workflows",
      approach: "AI-First & Practical",
      selectValue: "AI Solutions",
      deliverables: [
        "Intelligent chatbots and customer enquiry assistants",
        "Workflow automation and smart document processing",
        "Custom analytics and AI-assisted business tooling",
        "Responsible integration with clear evaluation & human oversight",
      ],
      tags: ["AI Assistants", "Automation", "Smart Search", "Data Insights"],
    },
    consulting: {
      eyebrow: "05 / Service Details",
      title: "IT Consulting",
      lead: "Strategic technology advice to help you pick the right stack, reduce unnecessary costs, and launch digital initiatives with confidence.",
      devices: "Strategy · Cloud · Stack",
      approach: "Clarity & ROI-Focused",
      selectValue: "IT Consulting",
      deliverables: [
        "Technical architecture planning and stack recommendations",
        "Website, app, and digital presence modernization roadmaps",
        "Performance, UX, and scalability reviews for existing systems",
        "Step-by-step launch guidance starting lean and scaling smart",
      ],
      tags: ["Roadmaps", "Tech Audits", "Digital Strategy", "Launch Plans"],
    },
    products: {
      eyebrow: "Upcoming / Roadmap",
      title: "Products & Portfolio",
      lead: "YALVEX is actively preparing future proprietary products and client showcase case studies. Reach out if you'd like to collaborate or build a custom product with us.",
      devices: "Launching Soon",
      approach: "Built Together",
      selectValue: "Custom Product / General Enquiry",
      deliverables: [
        "Upcoming suite of business-focused digital tools & products",
        "Verified client case studies & portfolio launches added progressively",
        "Dedicated discovery session if you want to co-create a product idea",
        "Early-access updates when new releases go live",
      ],
      tags: ["Coming Soon", "Custom Builds", "Partnerships"],
    },
  };

  const serviceModal = document.getElementById("serviceModal");
  const drawerClose = document.getElementById("drawerClose");
  const drawerEyebrow = document.getElementById("drawerEyebrow");
  const drawerTitle = document.getElementById("drawerTitle");
  const drawerLead = document.getElementById("drawerLead");
  const drawerDevices = document.getElementById("drawerDevices");
  const drawerApproach = document.getElementById("drawerApproach");
  const drawerDeliverables = document.getElementById("drawerDeliverables");
  const drawerTags = document.getElementById("drawerTags");
  const drawerEnquireBtn = document.getElementById("drawerEnquireBtn");
  const serviceSelect = document.getElementById("service");
  let activeServiceValue = "Website Development";

  function openServiceDrawer(key) {
    const info = SERVICES[key];
    if (!info || !serviceModal) return;
    activeServiceValue = info.selectValue;
    drawerEyebrow.textContent = info.eyebrow;
    drawerTitle.textContent = info.title;
    drawerLead.textContent = info.lead;
    drawerDevices.textContent = info.devices;
    drawerApproach.textContent = info.approach;
    drawerDeliverables.innerHTML = info.deliverables
      .map(
        (item) => `
          <li>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5L20 7"/></svg>
            <span>${item}</span>
          </li>`
      )
      .join("");
    drawerTags.innerHTML = info.tags.map((t) => `<span class="service-tag">${t}</span>`).join("");

    serviceModal.classList.add("open");
    serviceModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("locked");
    drawerClose?.focus();
  }

  function closeServiceDrawer() {
    if (!serviceModal) return;
    serviceModal.classList.remove("open");
    serviceModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("locked");
  }

  document.querySelectorAll("[data-service]").forEach((card) => {
    card.addEventListener("click", () => openServiceDrawer(card.dataset.service));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openServiceDrawer(card.dataset.service);
      }
    });
  });

  drawerClose?.addEventListener("click", closeServiceDrawer);
  serviceModal?.addEventListener("click", (e) => {
    if (e.target === serviceModal) closeServiceDrawer();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeServiceDrawer();
      setMenuOpen(false);
    }
  });

  drawerEnquireBtn?.addEventListener("click", () => {
    closeServiceDrawer();
    if (serviceSelect) serviceSelect.value = activeServiceValue;
    const contactEl = document.getElementById("contact");
    contactEl?.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => document.getElementById("fullName")?.focus(), 650);
  });

  /* ------------------------------------------------------------------------
     9. Copy-to-Clipboard Toast Notifications
     ------------------------------------------------------------------------ */
  const toast = document.getElementById("toast");
  const toastText = document.getElementById("toastText");
  let toastTimer = null;

  function showToast(msg) {
    if (!toast || !toastText) return;
    toastText.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  async function copyText(text, label) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`${label} copied`);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      showToast(`${label} copied`);
    }
  }

  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const val = btn.dataset.copy;
      copyText(val, val.includes("@") ? "Email" : val.match(/^\d/) ? "Phone" : "Location");
    });
  });

  /* Form validation and pre-filled mailto handoff */
  function fireSparkleBurst() {
    // Kept calm and refined — success card transition handles confirmation.
  }

  const enquiryForm = document.getElementById("enquiryForm");
  const formSuccess = document.getElementById("formSuccess");
  const mailtoLink = document.getElementById("mailtoLink");
  const copyEnquiryBtn = document.getElementById("copyEnquiryBtn");
  const resetFormBtn = document.getElementById("resetFormBtn");
  let lastFormattedEnquiry = "";

  function setError(name, msg) {
    const input = document.getElementById(name);
    const err = document.querySelector(`[data-error="${name}"]`);
    if (input?.parentElement) input.parentElement.classList.toggle("has-error", Boolean(msg));
    if (err) err.textContent = msg || "";
  }

  enquiryForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const company = document.getElementById("company").value.trim();
    const service = document.getElementById("service").value;
    const details = document.getElementById("details").value.trim();

    let valid = true;
    setError("fullName", "");
    setError("email", "");
    setError("service", "");
    setError("details", "");

    if (fullName.length < 2) {
      setError("fullName", "Please enter your full name.");
      valid = false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("email", "Please enter a valid email address.");
      valid = false;
    }
    if (!service) {
      setError("service", "Please choose a service.");
      valid = false;
    }
    if (details.length < 10) {
      setError("details", "Please share a few words about your project.");
      valid = false;
    }

    if (!valid) return;

    const subject = `Project Enquiry: ${service} — ${fullName}`;
    lastFormattedEnquiry = [
      `Hello YALVEX TECHNOLOGIES PRIVATE LIMITED,`,
      ``,
      `Name: ${fullName}`,
      `Email: ${email}`,
      `Company: ${company || "N/A"}`,
      `Service Required: ${service}`,
      ``,
      `Project Details:`,
      details,
    ].join("\n");

    const href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lastFormattedEnquiry)}`;
    if (mailtoLink) mailtoLink.href = href;

    enquiryForm.style.display = "none";
    formSuccess.classList.add("visible");
    fireSparkleBurst();
    showToast("Enquiry prepared — ready to send!");
  });

  copyEnquiryBtn?.addEventListener("click", () => {
    if (lastFormattedEnquiry) copyText(lastFormattedEnquiry, "Enquiry message");
  });

  resetFormBtn?.addEventListener("click", () => {
    enquiryForm.reset();
    enquiryForm.style.display = "";
    formSuccess.classList.remove("visible");
  });
})();
