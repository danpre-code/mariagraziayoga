/* ==========================================================================
   Maria Grazia Cataldo — Landing Page Interactivity
   - Sticky header shadow & floating WhatsApp trigger
   - Mobile navigation drawer
   - Scroll-reveal animations
   - Interactive Pranayama Breathing Guide (Sama Vritti / Surya / Chandra)
   - Accessible FAQ Accordion
   - Working WhatsApp & Email Contact Composer
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  /* 1. Dynamic footer year */
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* 2. Sticky header shadow + floating WhatsApp button */
  const header = document.querySelector(".site-header");
  const floatingWa = document.getElementById("floatingWa");

  const handleScroll = () => {
    const y = window.scrollY;
    if (header) header.classList.toggle("scrolled", y > 24);
    if (floatingWa) floatingWa.classList.toggle("visible", y > 460);
  };
  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  /* 3. Mobile navigation drawer */
  const menuToggle = document.getElementById("menuToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");

  if (menuToggle && mobileDrawer) {
    const closeMenu = () => {
      menuToggle.setAttribute("aria-expanded", "false");
      mobileDrawer.setAttribute("aria-hidden", "true");
      mobileDrawer.classList.remove("open");
    };

    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
      mobileDrawer.setAttribute("aria-hidden", String(isOpen));
      mobileDrawer.classList.toggle("open", !isOpen);
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });
  }

  /* 4. Scroll-reveal animations */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* 5. Accessible FAQ Accordion */
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach((item) => {
    const btn = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");
    if (!btn || !answer) return;

    btn.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");

      faqItems.forEach((other) => {
        other.classList.remove("open");
        const otherBtn = other.querySelector(".faq-question");
        const otherAns = other.querySelector(".faq-answer");
        if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
        if (otherAns) otherAns.style.maxHeight = null;
      });

      if (!isOpen) {
        item.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
        answer.style.maxHeight = `${answer.scrollHeight}px`;
      }
    });
  });

  /* 7. Working Contact Form -> Pre-filled WhatsApp or Email */
  const contactForm = document.getElementById("contactForm");
  const sendEmailBtn = document.getElementById("sendEmailBtn");
  const formFeedback = document.getElementById("formFeedback");

  const buildInquiryText = () => {
    const name = (document.getElementById("visitorName")?.value || "").trim();
    const interest = (document.getElementById("visitorInterest")?.value || "").trim();
    const msg = (document.getElementById("visitorMessage")?.value || "").trim();

    if (!name) {
      if (formFeedback) {
        formFeedback.textContent = "Inserisci il tuo nome prima di inviare il messaggio.";
      }
      document.getElementById("visitorName")?.focus();
      return null;
    }

    const lines = [
      `Ciao Maria Grazia, sono ${name}!`,
      `Ti scrivo per: ${interest}.`,
    ];
    if (msg) lines.push(`Messaggio: ${msg}`);
    lines.push("Grazie mille!");

    return { name, interest, body: lines.join("\n") };
  };

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = buildInquiryText();
      if (!data) return;

      const waUrl = `https://wa.me/393395229385?text=${encodeURIComponent(data.body)}`;
      if (formFeedback) {
        formFeedback.textContent = "Apertura di WhatsApp con il tuo messaggio pronto...";
      }
      window.open(waUrl, "_blank", "noopener,noreferrer");
    });
  }

  if (sendEmailBtn) {
    sendEmailBtn.addEventListener("click", () => {
      const data = buildInquiryText();
      if (!data) return;

      const subject = `Richiesta informazioni — ${data.interest}`;
      const mailtoUrl = `mailto:mgrazia.cataldo@gmail.com?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(data.body)}`;
      if (formFeedback) {
        formFeedback.textContent = "Apertura del tuo client email con il messaggio pronto...";
      }
      window.location.href = mailtoUrl;
    });
  }

  /* 8. Lightbox Modal for Certificates & Course Photos */
  const lightbox = document.getElementById("mediaLightbox");
  const lightboxBackdrop = document.getElementById("lightboxBackdrop");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");
  const lightboxCounter = document.getElementById("lightboxCounter");

  const certificateGallery = [
    {
      src: "assets/certificati/cert-isyco-2014.svg",
      title: "Diploma Istruttrice Hatha Yoga — ISYCO (2014)",
      caption:
        "Facsimile dimostrativo del diploma ISYCO (patrocinato dal Dip. di Studi Orientali — Università di Torino).",
    },
    {
      src: "assets/certificati/cert-anusara-100h.svg",
      title: "Attestato Full Immersion 100 ore — Anusara Yoga",
      caption:
        "Facsimile dimostrativo dell'attestato conseguito presso Atma Studio (Bologna) con il M° Piero Vivarelli.",
    },
    {
      src: "assets/certificati/cert-yani-stress-2015.svg",
      title: "Attestato Yoga nella gestione dello Stress — YANI (2015)",
      caption:
        "Facsimile dimostrativo dell'attestato YANI (Federazione Italiana Yoga) e seminari metodo Anubhava.",
    },
    {
      src: "assets/certificati/cert-posturale-coaching.svg",
      title: "Diploma Ginnastica Posturale 1° Livello & Natural Life Coaching",
      caption:
        "Facsimile dimostrativo della qualifica Non solo Fitness e formazione in Natural Life Coaching.",
    },
  ];

  let activeGallery = [];
  let activeGalleryIndex = 0;

  const renderLightboxItem = () => {
    const item = activeGallery[activeGalleryIndex];
    if (!item || !lightboxImg) return;

    lightboxImg.src = item.src;
    lightboxImg.alt = item.title;
    if (lightboxTitle) lightboxTitle.textContent = item.title;
    if (lightboxCaption) lightboxCaption.textContent = item.caption || "";

    const hasMultiple = activeGallery.length > 1;
    if (lightboxPrev) lightboxPrev.classList.toggle("hidden", !hasMultiple);
    if (lightboxNext) lightboxNext.classList.toggle("hidden", !hasMultiple);
    if (lightboxCounter) {
      lightboxCounter.textContent = hasMultiple
        ? `Certificato ${activeGalleryIndex + 1} di ${activeGallery.length}`
        : "";
    }
  };

  const openLightbox = (items, index = 0) => {
    if (!lightbox || !items.length) return;
    activeGallery = items;
    activeGalleryIndex = index;
    renderLightboxItem();
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    lightboxClose?.focus();
  };

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  const stepLightbox = (delta) => {
    if (activeGallery.length <= 1) return;
    activeGalleryIndex =
      (activeGalleryIndex + delta + activeGallery.length) % activeGallery.length;
    renderLightboxItem();
  };

  document.querySelectorAll("[data-lightbox-src]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const src = trigger.getAttribute("data-lightbox-src") || "";
      const title = trigger.getAttribute("data-lightbox-title") || "";
      const caption = trigger.getAttribute("data-lightbox-caption") || "";
      const group = trigger.getAttribute("data-lightbox-group");

      if (group === "certificati") {
        const idx = certificateGallery.findIndex((c) => c.src === src);
        openLightbox(certificateGallery, idx >= 0 ? idx : 0);
      } else {
        openLightbox([{ src, title, caption }], 0);
      }
    });
  });

  lightboxClose?.addEventListener("click", closeLightbox);
  lightboxBackdrop?.addEventListener("click", closeLightbox);
  lightboxPrev?.addEventListener("click", () => stepLightbox(-1));
  lightboxNext?.addEventListener("click", () => stepLightbox(1));

  document.addEventListener("keydown", (e) => {
    if (!lightbox?.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") stepLightbox(-1);
    if (e.key === "ArrowRight") stepLightbox(1);
  });

  /* 8. Yogic Perimeter Strolling & Random Yoga Poses Mini Character */
  const prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const perimeterStage = document.getElementById("yogiPerimeterStage");

  if (perimeterStage) {
    const el = document.createElement("div");
    el.className = "yogi-figure-wrap";
    el.setAttribute("data-pose", "walk");
    el.title = "Clicca per cambiare posizione yoga";
    el.innerHTML = `
      <span class="yogi-breath-label">inspira...</span>
      <svg class="yogi-svg" viewBox="0 0 80 88" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="40" cy="82" rx="16" ry="3" fill="#243B2D" opacity="0.16" />
        <circle class="yogi-aura-outer" cx="40" cy="44" r="24" fill="#C58B24" />
        <circle class="yogi-aura-inner" cx="40" cy="44" r="16" fill="#5E7563" />
        <path class="yogi-leaf" d="M18 24 C15 20, 15 15, 20 13 C22 17, 22 21, 18 24 Z" fill="#C58B24" />
        <path class="yogi-leaf" d="M62 22 C65 18, 65 13, 60 11 C58 15, 58 19, 62 22 Z" fill="#5E7563" />

        <g class="yogi-flip">
          <!-- 0. WALKING -->
          <g class="yogi-pose yogi-pose--walk">
            <g class="yogi-body-group">
              <g class="yogi-arm-back">
                <path d="M40 34 C35 40, 33 46, 32 51" stroke="#DCB18C" stroke-width="3.8" stroke-linecap="round" />
              </g>
              <g class="yogi-leg-back">
                <path d="M39 54 L35 77" stroke="#1C2F23" stroke-width="4.8" stroke-linecap="round" />
                <ellipse cx="37" cy="79" rx="3.8" ry="1.9" fill="#C58B24" />
              </g>
              <g class="yogi-leg-front">
                <path d="M41 54 L45 77" stroke="#243B2D" stroke-width="5" stroke-linecap="round" />
                <ellipse cx="47" cy="79" rx="4" ry="1.9" fill="#C58B24" />
              </g>
              <path d="M34 33 C34 29.5, 46 29.5, 46 33 L49 54.5 C45 57, 35 57, 31 54.5 Z" fill="#C58B24" />
              <path d="M36.5 34 C39 41, 41 48, 43.5 53.5" stroke="#E2B254" stroke-width="1.4" opacity="0.65" stroke-linecap="round" />
              <g class="yogi-arm-front">
                <path d="M40 34 C45 40, 47 46, 48 51" stroke="#E9C2A0" stroke-width="4" stroke-linecap="round" />
              </g>
              <circle cx="32" cy="16" r="4.8" fill="#2E251F" />
              <circle cx="40.5" cy="22" r="7.2" fill="#E9C2A0" />
              <path d="M33.5 21 C34 14.5, 43.5 13.5, 47.2 18.2 C44 17.4, 38.8 18.2, 35.2 22.8 Z" fill="#2E251F" />
              <path d="M42.5 22 Q44.2 23.4 45.6 22" stroke="#5B4638" stroke-width="1.2" stroke-linecap="round" fill="none" />
            </g>
          </g>

          <!-- 1. SUN BREATH (Urdhva Hastasana) -->
          <g class="yogi-pose yogi-pose--breath">
            <path d="M37.5 54 L36.5 78" stroke="#1C2F23" stroke-width="4.8" stroke-linecap="round" />
            <path d="M42.5 54 L43.5 78" stroke="#243B2D" stroke-width="4.8" stroke-linecap="round" />
            <ellipse cx="36" cy="79.5" rx="3.5" ry="1.8" fill="#C58B24" />
            <ellipse cx="44" cy="79.5" rx="3.5" ry="1.8" fill="#C58B24" />
            <!-- Raised arms in open sun breath -->
            <path d="M35 34 C26 26, 24 15, 34 8" stroke="#DCB18C" stroke-width="3.8" stroke-linecap="round" fill="none" />
            <path d="M45 34 C54 26, 56 15, 46 8" stroke="#E9C2A0" stroke-width="3.8" stroke-linecap="round" fill="none" />
            <path d="M34 33 C34 29.5, 46 29.5, 46 33 L48.5 55 C44.5 57.5, 35.5 57.5, 31.5 55 Z" fill="#C58B24" />
            <circle cx="40" cy="14" r="4.5" fill="#2E251F" />
            <circle cx="40" cy="22.5" r="7" fill="#E9C2A0" />
            <path d="M33.2 21.5 C34 15, 46 15, 46.8 21.5 C44 19, 36 19, 33.2 21.5 Z" fill="#2E251F" />
            <path d="M37.5 23.2 Q40 25 42.5 23.2" stroke="#5B4638" stroke-width="1.2" stroke-linecap="round" fill="none" />
          </g>

          <!-- 2. TREE POSE (Vrksasana) -->
          <g class="yogi-pose yogi-pose--tree">
            <!-- Standing leg -->
            <path d="M39 54 L39 78.5" stroke="#243B2D" stroke-width="5" stroke-linecap="round" />
            <ellipse cx="39" cy="80" rx="4" ry="1.8" fill="#C58B24" />
            <!-- Bent tree leg -->
            <path d="M42 54 L54 61 L42 66" stroke="#1C2F23" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round" fill="none" />
            <!-- Arms joined overhead in Namaste -->
            <path d="M35 35 C27 25, 30 13, 39.5 6" stroke="#DCB18C" stroke-width="3.6" stroke-linecap="round" fill="none" />
            <path d="M45 35 C53 25, 50 13, 40.5 6" stroke="#E9C2A0" stroke-width="3.6" stroke-linecap="round" fill="none" />
            <path d="M34 33 C34 29.5, 46 29.5, 46 33 L48 55 C44 57.5, 36 57.5, 32 55 Z" fill="#C58B24" />
            <circle cx="40" cy="15" r="4.3" fill="#2E251F" />
            <circle cx="40" cy="23" r="6.8" fill="#E9C2A0" />
            <path d="M33.5 22 C34.5 16, 45.5 16, 46.5 22 C43.5 19.5, 36.5 19.5, 33.5 22 Z" fill="#2E251F" />
            <path d="M37.8 23.8 Q40 25.4 42.2 23.8" stroke="#5B4638" stroke-width="1.2" stroke-linecap="round" fill="none" />
          </g>

          <!-- 3. LOTUS MEDITATION (Padmasana) -->
          <g class="yogi-pose yogi-pose--lotus">
            <!-- Crossed legs -->
            <path d="M34 69 C24 70, 21 77, 30 78.5 L49 78.5" stroke="#1C2F23" stroke-width="5.2" stroke-linecap="round" fill="none" />
            <path d="M46 69 C56 70, 59 77, 50 78.5 L31 78.5" stroke="#243B2D" stroke-width="5.2" stroke-linecap="round" fill="none" />
            <!-- Tunic seated -->
            <path d="M34 50 C34 46.5, 46 46.5, 46 50 L49 71 C44.5 73.5, 35.5 73.5, 31 71 Z" fill="#C58B24" />
            <!-- Arms resting gently on knees in Chin Mudra -->
            <path d="M34 51 C28 58, 25 65, 25 71" stroke="#DCB18C" stroke-width="3.6" stroke-linecap="round" fill="none" />
            <path d="M46 51 C52 58, 55 65, 55 71" stroke="#E9C2A0" stroke-width="3.6" stroke-linecap="round" fill="none" />
            <circle cx="24.5" cy="71.5" r="2.1" fill="#E9C2A0" />
            <circle cx="55.5" cy="71.5" r="2.1" fill="#E9C2A0" />
            <!-- Head -->
            <circle cx="40" cy="31" r="4.5" fill="#2E251F" />
            <circle cx="40" cy="39.5" r="7" fill="#E9C2A0" />
            <path d="M33.2 38.5 C34 32, 46 32, 46.8 38.5 C44 36, 36 36, 33.2 38.5 Z" fill="#2E251F" />
            <path d="M37.5 40.3 Q40 42 42.5 40.3" stroke="#5B4638" stroke-width="1.2" stroke-linecap="round" fill="none" />
          </g>

          <!-- 4. WARRIOR II (Virabhadrasana II) -->
          <g class="yogi-pose yogi-pose--warrior">
            <!-- Back extended leg -->
            <path d="M37 56 L19 78" stroke="#1C2F23" stroke-width="4.8" stroke-linecap="round" />
            <ellipse cx="18" cy="79.5" rx="3.8" ry="1.8" fill="#C58B24" />
            <!-- Front bent warrior leg -->
            <path d="M43 56 L57 63 L56 78.5" stroke="#243B2D" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none" />
            <ellipse cx="57.5" cy="79.8" rx="4" ry="1.8" fill="#C58B24" />
            <!-- Arms extended wide -->
            <path d="M34 39 L12 39" stroke="#DCB18C" stroke-width="3.8" stroke-linecap="round" />
            <path d="M46 39 L68 38" stroke="#E9C2A0" stroke-width="3.8" stroke-linecap="round" />
            <!-- Torso -->
            <path d="M34 37 C34 33.5, 46 33.5, 46 37 L48.5 58 C44 60, 36 60, 31.5 58 Z" fill="#C58B24" />
            <!-- Head gazing forward -->
            <circle cx="33" cy="20" r="4.5" fill="#2E251F" />
            <circle cx="40.5" cy="26.5" r="7" fill="#E9C2A0" />
            <path d="M33.8 25.5 C34.5 19.5, 44 18.5, 47.2 23 C44 22.2, 38.8 23, 35.5 27 Z" fill="#2E251F" />
            <path d="M42.5 26.8 Q44.2 28 45.6 26.8" stroke="#5B4638" stroke-width="1.2" stroke-linecap="round" fill="none" />
          </g>

          <!-- 5. DANCER POSE (Natarajasana - omaggio alla foto profilo di Maria Grazia!) -->
          <g class="yogi-pose yogi-pose--dancer">
            <!-- Standing leg -->
            <path d="M43 54 L42 78.5" stroke="#243B2D" stroke-width="5" stroke-linecap="round" />
            <ellipse cx="42.5" cy="80" rx="4" ry="1.8" fill="#C58B24" />
            <!-- Lifted curved back leg -->
            <path d="M39 54 C28 53, 21 44, 23 30" stroke="#1C2F23" stroke-width="4.6" stroke-linecap="round" fill="none" />
            <!-- Back arm reaching to hold lifted foot -->
            <path d="M40 36 C33 34, 27 32, 23 30" stroke="#DCB18C" stroke-width="3.6" stroke-linecap="round" fill="none" />
            <!-- Front arm reaching gracefully up & forward -->
            <path d="M48 37 C56 32, 62 25, 67 19" stroke="#E9C2A0" stroke-width="3.8" stroke-linecap="round" fill="none" />
            <!-- Slightly arched torso -->
            <path d="M39 36 C40 32.5, 50 34, 49.5 38 L47 55.5 C43 57.5, 36.5 56.5, 35 53.5 Z" fill="#C58B24" />
            <!-- Head -->
            <circle cx="40.5" cy="18.5" r="4.5" fill="#2E251F" />
            <circle cx="48" cy="24.5" r="6.8" fill="#E9C2A0" />
            <path d="M41.5 23.5 C42.2 17.5, 51.5 16.8, 54.5 21.2 C51.5 20.5, 46.5 21.2, 43 25 Z" fill="#2E251F" />
            <path d="M50 24.8 Q51.5 26 52.8 24.8" stroke="#5B4638" stroke-width="1.2" stroke-linecap="round" fill="none" />
          </g>
        </g>
      </svg>
    `;
    perimeterStage.appendChild(el);
    const labelEl = el.querySelector(".yogi-breath-label");

    const yogaPoses = [
      { id: "breath", inhale: "respiro · inspira...", exhale: "respiro · espira..." },
      { id: "tree", inhale: "albero · equilibrio", exhale: "albero · radica..." },
      { id: "lotus", inhale: "loto · inspira...", exhale: "loto · quiete..." },
      { id: "warrior", inhale: "guerriero · forza", exhale: "guerriero · espira..." },
      { id: "dancer", inhale: "danzatrice · grazia", exhale: "danzatrice · respiro" },
    ];

    const figW = 72;
    const state = {
      currentX: 44,
      targetX: 44,
      lastScrollY: window.scrollY,
      facingLeft: false,
      isScrolling: false,
      mode: "inhale", // "walking" | "inhale" | "exhale"
      timer: 2.8,
      currentPose: yogaPoses[0],
      lastPoseId: "",
      idlePoseCycles: 0,
    };

    const getXBounds = () => {
      const vw = window.innerWidth;
      const minX = vw < 580 ? 36 : 48;
      // Keep clean clearance from bottom-right WhatsApp button & keep label inside viewport
      const rightReserve = vw < 580 ? 84 : 162;
      const maxX = Math.max(minX + 40, vw - figW - rightReserve);
      return { minX, maxX };
    };

    const computeScrollTargetX = () => {
      const { minX, maxX } = getXBounds();
      const scrollable = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const ratio = Math.min(1, Math.max(0, window.scrollY / scrollable));
      return minX + (maxX - minX) * ratio;
    };

    const pickRandomPose = () => {
      const pool = yogaPoses.filter((p) => p.id !== state.lastPoseId);
      const chosen = pool[Math.floor(Math.random() * pool.length)];
      state.lastPoseId = chosen.id;
      return chosen;
    };

    const enterRandomPose = () => {
      state.currentPose = pickRandomPose();
      state.mode = "inhale";
      state.timer = 2.9;
      el.setAttribute("data-pose", state.currentPose.id);
      el.classList.remove("is-exhale");
      el.classList.add("is-posing", "is-inhale");
      if (labelEl) labelEl.textContent = state.currentPose.inhale;
    };

    el.addEventListener("click", enterRandomPose);

    // Initialize immediately visible at bottom-left on page load
    state.targetX = computeScrollTargetX();
    state.currentX = state.targetX;
    el.style.transform = `translate3d(${state.currentX.toFixed(1)}px, 0, 0)`;
    enterRandomPose();

    let scrollStopTimer = null;

    window.addEventListener(
      "scroll",
      () => {
        const y = window.scrollY;
        const deltaY = y - state.lastScrollY;
        state.lastScrollY = y;

        state.targetX = computeScrollTargetX();

        if (Math.abs(deltaY) > 0.5) {
          state.facingLeft = deltaY < 0;
          el.classList.toggle("facing-left", state.facingLeft);

          if (!prefersReducedMotion) {
            state.isScrolling = true;
            state.mode = "walking";
            el.setAttribute("data-pose", "walk");
            el.classList.remove("is-posing", "is-inhale", "is-exhale");
            if (labelEl) {
              labelEl.textContent =
                deltaY > 0 ? "cammino · respiro..." : "ritorno · respiro...";
            }
          }
        }

        if (scrollStopTimer) clearTimeout(scrollStopTimer);
        scrollStopTimer = setTimeout(() => {
          state.isScrolling = false;
          if (!prefersReducedMotion) {
            enterRandomPose();
          }
        }, 420);
      },
      { passive: true }
    );

    window.addEventListener("resize", () => {
      state.targetX = computeScrollTargetX();
      if (prefersReducedMotion) {
        state.currentX = state.targetX;
        el.style.transform = `translate3d(${state.currentX.toFixed(1)}px, 0, 0)`;
      }
    });

    if (!prefersReducedMotion) {
      let lastTs = performance.now();

      const loop = (now) => {
        const dt = Math.min((now - lastTs) / 1000, 0.1);
        lastTs = now;

        // Smoothly glide horizontally along the bottom edge following scroll position
        const diff = state.targetX - state.currentX;
        if (Math.abs(diff) > 0.25) {
          state.currentX += diff * Math.min(1, dt * 8.5);
        } else {
          state.currentX = state.targetX;
        }
        el.style.transform = `translate3d(${state.currentX.toFixed(1)}px, 0, 0)`;

        // While stationary (not actively scrolling), breathe gently & alternate random poses
        if (!state.isScrolling) {
          state.timer -= dt;
          if (state.mode === "inhale" && state.timer <= 0) {
            state.mode = "exhale";
            state.timer = 2.8;
            el.classList.remove("is-inhale");
            el.classList.add("is-exhale");
            if (labelEl) labelEl.textContent = state.currentPose.exhale;
          } else if (state.mode === "exhale" && state.timer <= 0) {
            // Switch calmly to another random yoga pose!
            enterRandomPose();
          }
        }

        requestAnimationFrame(loop);
      };

      requestAnimationFrame(loop);
    }
  }
});
