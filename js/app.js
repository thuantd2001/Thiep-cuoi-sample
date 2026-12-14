(() => {
  "use strict";

  const CONFIG = window.WEDDING_CONFIG;
  if (!CONFIG) return;

  const STORAGE_WISHES_KEY = "vietnamese_wedding_wishes_v1";
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ============================================================
     HELPERS
     ============================================================ */
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

  function setText(id, value) {
    const el = document.getElementById(id);
    if (el && typeof value === "string") el.textContent = value;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  let toastTimer = null;
  function showToast(message) {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 3200);
  }

  async function copyToClipboard(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (_) {
      // fallback below
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (_) {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok;
  }

  function getGuestNameFromUrl() {
    const params = new URLSearchParams(window.location.search);
    const raw = params.get("guest") || params.get("to") || params.get("khach");
    return raw ? raw.trim().slice(0, 80) : "";
  }

  /* ============================================================
     1. HYDRATE CONTENT FROM WEDDING_CONFIG
     ============================================================ */
  function hydratePage() {
    const { meta, couple, weddingDate, hero, dressCode, gifts } = CONFIG;

    document.title = meta.title;
    const metaDesc = $('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", meta.description);

    // Monogram & Envelope
    const navBrandText = $(".nav-brand-text");
    if (navBrandText) navBrandText.textContent = couple.monogram;

    const envCouple = $("#envelope-couple-names");
    if (envCouple) {
      envCouple.innerHTML = `<span class="couple-name-part">${escapeHtml(
        couple.groom.shortName
      )}</span><span class="couple-amp">&amp;</span><span class="couple-name-part">${escapeHtml(
        couple.bride.shortName
      )}</span>`;
    }
    setText("envelope-date-text", weddingDate.displayShort);

    // Personalized Guest Name
    const guestName = getGuestNameFromUrl();
    if (guestName) {
      setText("envelope-guest-name", guestName);
      const pill = $("#hero-guest-pill");
      if (pill) {
        pill.textContent = `Kính mời: ${guestName}`;
        pill.hidden = false;
      }
      const rsvpNameInput = $("#rsvp-name");
      if (rsvpNameInput) rsvpNameInput.value = guestName;
    }

    // Hero
    const heroImg = $("#hero-image");
    if (heroImg) {
      heroImg.src = hero.image;
      heroImg.alt = `Ảnh cưới ${couple.groom.shortName} và ${couple.bride.shortName}`;
    }
    setText("hero-subtitle", hero.subtitle);
    setText("hero-groom-name", couple.groom.shortName);
    setText("hero-bride-name", couple.bride.shortName);
    setText("hero-solar-date", weddingDate.displayFull);
    setText("hero-lunar-date", weddingDate.lunarDate);
    setText("hero-quote", hero.quote);

    // Families
    setText("groom-father", couple.groom.father);
    setText("groom-mother", couple.groom.mother);
    setText("groom-family-address", couple.groom.familyAddress);
    setText("bride-father", couple.bride.father);
    setText("bride-mother", couple.bride.mother);
    setText("bride-family-address", couple.bride.familyAddress);
    setText("announce-groom", couple.groom.fullName);
    setText("announce-bride", couple.bride.fullName);

    // Couple Showcase
    const groomImg = $("#groom-portrait");
    if (groomImg) {
      groomImg.src = couple.groom.portrait;
      groomImg.alt = `Chú rể ${couple.groom.fullName}`;
    }
    const brideImg = $("#bride-portrait");
    if (brideImg) {
      brideImg.src = couple.bride.portrait;
      brideImg.alt = `Cô dâu ${couple.bride.fullName}`;
    }
    setText("groom-order", couple.groom.order);
    setText("groom-full-name", couple.groom.fullName);
    setText("groom-bio", couple.groom.bio);
    setText("bride-order", couple.bride.order);
    setText("bride-full-name", couple.bride.fullName);
    setText("bride-bio", couple.bride.bio);

    // Dress code & Gift Banner & Footer
    setText("dresscode-note", dressCode.note);
    setText("gift-banner-desc", gifts.subtitle);
    setText("footer-names", `${couple.groom.shortName} & ${couple.bride.shortName}`);
    setText("footer-date", weddingDate.displayShort);

    renderStory();
    renderCalendar();
    renderEvents();
    renderSchedule();
    renderDressCode();
    renderGallery();
  }

  function renderStory() {
    const container = $("#story-timeline");
    if (!container) return;
    container.innerHTML = CONFIG.story
      .map(
        (item) => `
        <article class="story-item reveal">
          <span class="story-node" aria-hidden="true"></span>
          <div class="story-media">
            <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" loading="lazy" />
          </div>
          <div class="story-text">
            <span class="story-year">${escapeHtml(item.year)}</span>
            <h3 class="story-title">${escapeHtml(item.title)}</h3>
            <p class="story-desc">${escapeHtml(item.description)}</p>
          </div>
        </article>
      `
      )
      .join("");
  }

  function renderCalendar() {
    const { day, month, year, displayFull, lunarDate } = CONFIG.weddingDate;
    setText("cal-month-label", `Tháng ${String(month).padStart(2, "0")}`);
    setText("cal-year-label", String(year));
    setText("cal-solar-text", displayFull);
    setText("cal-lunar-text", lunarDate);

    const daysEl = $("#calendar-days");
    if (!daysEl) return;

    // JS month is 0-indexed; Monday-first offset (T2=0 .. CN=6)
    const firstDay = new Date(year, month - 1, 1);
    const startOffset = (firstDay.getDay() + 6) % 7;
    const totalDays = new Date(year, month, 0).getDate();

    const cells = [];
    for (let i = 0; i < startOffset; i++) {
      cells.push('<span class="calendar-day is-empty" aria-hidden="true"></span>');
    }
    for (let d = 1; d <= totalDays; d++) {
      const isWedding = d === day;
      cells.push(
        `<span class="calendar-day${isWedding ? " is-wedding-day" : ""}"${
          isWedding ? ' aria-label="Ngày cưới"' : ""
        }>${d}</span>`
      );
    }
    daysEl.innerHTML = cells.join("");
  }

  function renderEvents() {
    const container = $("#event-cards-container");
    if (!container) return;

    container.innerHTML = CONFIG.events
      .map(
        (ev, idx) => `
        <article class="event-card reveal">
          <span class="event-badge">${escapeHtml(ev.badge)}</span>
          <h3 class="event-title">${escapeHtml(ev.title)}</h3>
          <div class="event-meta">
            <div class="event-meta-row">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
                <circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2" stroke-linecap="round"/>
              </svg>
              <span>${escapeHtml(ev.displayTime)}</span>
            </div>
            <div class="event-meta-row">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
                <path d="M12 21s-6-5.3-6-10a6 6 0 1 1 12 0c0 4.7-6 10-6 10Z"/><circle cx="12" cy="11" r="2.2"/>
              </svg>
              <div>
                <div class="event-venue-strong">${escapeHtml(ev.venue)}</div>
                <div>${escapeHtml(ev.address)}</div>
              </div>
            </div>
          </div>
          <div class="event-actions">
            <a class="btn-outline" href="${escapeHtml(ev.mapUrl)}" target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
                <path d="M9 18l-6 3V6l6-3 6 3 6-3v15l-6 3-6-3Z"/><path d="M9 3v15M15 6v15"/>
              </svg>
              <span>Xem Bản Đồ</span>
            </a>
            <button type="button" class="btn-outline" data-download-ics="${idx}">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
                <rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>
              </svg>
              <span>Thêm Vào Lịch</span>
            </button>
          </div>
        </article>
      `
      )
      .join("");

    $$("[data-download-ics]", container).forEach((btn) => {
      btn.addEventListener("click", () => {
        const eventObj = CONFIG.events[Number(btn.dataset.downloadIcs)];
        if (eventObj) downloadIcs(eventObj);
      });
    });
  }

  function formatIcsUtc(isoString) {
    const d = new Date(isoString);
    return d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
  }

  function downloadIcs(ev) {
    const { couple } = CONFIG;
    const summary = `${ev.title} — ${couple.groom.shortName} & ${couple.bride.shortName}`;
    const location = `${ev.venue}, ${ev.address}`;
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//ThiepCuoi//WeddingInvitation//VI",
      "BEGIN:VEVENT",
      `DTSTART:${formatIcsUtc(ev.startIso)}`,
      `DTEND:${formatIcsUtc(ev.endIso)}`,
      `SUMMARY:${summary}`,
      `LOCATION:${location}`,
      `DESCRIPTION:Trân trọng kính mời bạn chung vui lễ cưới của ${couple.groom.fullName} và ${couple.bride.fullName}.`,
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `thiep-cuoi-${couple.groom.shortName.toLowerCase().replace(/\s+/g, "-")}.ics`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast("Đã tải tệp lịch (.ics) thành công!");
  }

  function renderSchedule() {
    const list = $("#schedule-list");
    if (!list) return;
    list.innerHTML = CONFIG.schedule
      .map(
        (item) => `
        <li class="schedule-item">
          <span class="schedule-time">${escapeHtml(item.time)}</span>
          <span class="schedule-dot" aria-hidden="true"></span>
          <div class="schedule-content">
            <h4>${escapeHtml(item.title)}</h4>
            <p>${escapeHtml(item.note)}</p>
          </div>
        </li>
      `
      )
      .join("");
  }

  function renderDressCode() {
    const container = $("#dresscode-swatches");
    if (!container) return;
    container.innerHTML = CONFIG.dressCode.colors
      .map(
        (c) => `
        <div class="swatch-item">
          <span class="swatch-circle" style="background-color: ${escapeHtml(c.hex)}"></span>
          <span class="swatch-name">${escapeHtml(c.name)}</span>
        </div>
      `
      )
      .join("");
  }

  function renderGallery() {
    const grid = $("#gallery-grid");
    if (!grid) return;

    grid.innerHTML = CONFIG.gallery
      .map((item, idx) => {
        const spanClass = item.span === "wide" ? " span-wide" : item.span === "tall" ? " span-tall" : "";
        return `
          <button type="button" class="gallery-item${spanClass} reveal" data-gallery-idx="${idx}" aria-label="Xem ảnh: ${escapeHtml(item.caption)}">
            <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.caption)}" loading="lazy" />
            <div class="gallery-overlay">
              <span class="gallery-caption">${escapeHtml(item.caption)}</span>
            </div>
          </button>
        `;
      })
      .join("");

    $$("[data-gallery-idx]", grid).forEach((el) => {
      el.addEventListener("click", () => openLightbox(Number(el.dataset.galleryIdx)));
    });
  }

  /* ============================================================
     2. INTERACTIVE ENVELOPE INTRO
     ============================================================ */
  function initEnvelope() {
    const overlay = $("#envelope-overlay");
    const openBtn = $("#open-invitation-btn");
    if (!overlay || !openBtn) return;

    const params = new URLSearchParams(window.location.search);
    if (params.get("open") === "1") {
      overlay.classList.add("is-opened");
      document.body.classList.remove("envelope-locked");
      return;
    }

    const openEnvelope = () => {
      overlay.classList.add("is-opening");
      document.body.classList.remove("envelope-locked");
      startMusicSafely();

      setTimeout(() => {
        overlay.classList.add("is-opened");
      }, 650);
    };

    openBtn.addEventListener("click", openEnvelope);
  }

  /* ============================================================
     3. COUNTDOWN TIMER
     ============================================================ */
  function initCountdown() {
    const targetTime = new Date(CONFIG.weddingDate.iso).getTime();
    const bar = $("#countdown-bar");
    if (!bar || Number.isNaN(targetTime)) return;

    const update = () => {
      const diff = targetTime - Date.now();
      if (diff <= 0) {
        bar.innerHTML = `<span style="font-family: var(--font-display); font-style: italic; font-size: 1.25rem; color: var(--gold-light); padding: 4px 12px;">Hôm nay là ngày trọng đại của chúng mình!</span>`;
        return false;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      setText("cd-days", String(days).padStart(2, "0"));
      setText("cd-hours", String(hours).padStart(2, "0"));
      setText("cd-minutes", String(minutes).padStart(2, "0"));
      setText("cd-seconds", String(seconds).padStart(2, "0"));
      return true;
    };

    if (update()) {
      const timer = setInterval(() => {
        if (!update()) clearInterval(timer);
      }, 1000);
    }
  }

  /* ============================================================
     4. STICKY NAV, MOBILE DRAWER & SCROLL REVEAL
     ============================================================ */
  function initNavigation() {
    const header = $("#site-header");
    const toggleBtn = $("#nav-menu-toggle");
    const drawer = $("#mobile-drawer");
    const navLinks = $$(".nav-links a");

    const onScroll = () => {
      if (header) {
        header.classList.toggle("is-scrolled", window.scrollY > 60);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const closeDrawer = () => {
      if (!drawer || !toggleBtn) return;
      drawer.classList.remove("is-open");
      drawer.setAttribute("aria-hidden", "true");
      toggleBtn.classList.remove("is-active");
      toggleBtn.setAttribute("aria-expanded", "false");
    };

    if (toggleBtn && drawer) {
      toggleBtn.addEventListener("click", () => {
        const willOpen = !drawer.classList.contains("is-open");
        drawer.classList.toggle("is-open", willOpen);
        drawer.setAttribute("aria-hidden", String(!willOpen));
        toggleBtn.classList.toggle("is-active", willOpen);
        toggleBtn.setAttribute("aria-expanded", String(willOpen));
      });

      $$("a, button", drawer).forEach((el) => el.addEventListener("click", closeDrawer));
    }

    // Active section highlight
    const sections = navLinks
      .map((a) => document.querySelector(a.getAttribute("href")))
      .filter(Boolean);

    if ("IntersectionObserver" in window && sections.length) {
      const secObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              navLinks.forEach((a) => {
                a.classList.toggle("active", a.getAttribute("href") === `#${entry.target.id}`);
              });
            }
          });
        },
        { rootMargin: "-40% 0px -50% 0px" }
      );
      sections.forEach((sec) => secObserver.observe(sec));
    }
  }

  function initScrollReveal() {
    const reveals = $$(".reveal");
    if (!reveals.length) return;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      reveals.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -36px 0px" }
    );

    reveals.forEach((el) => observer.observe(el));
  }

  /* ============================================================
     5. GALLERY LIGHTBOX
     ============================================================ */
  let currentGalleryIdx = 0;

  function openLightbox(index) {
    const lightbox = $("#lightbox");
    if (!lightbox || !CONFIG.gallery.length) return;
    currentGalleryIdx = (index + CONFIG.gallery.length) % CONFIG.gallery.length;
    updateLightboxImage();
    lightbox.hidden = false;
    document.body.classList.add("modal-open");
  }

  function updateLightboxImage() {
    const item = CONFIG.gallery[currentGalleryIdx];
    const img = $("#lightbox-img");
    const cap = $("#lightbox-caption");
    if (!item || !img || !cap) return;
    img.src = item.src;
    img.alt = item.caption;
    cap.textContent = item.caption;
  }

  function closeLightbox() {
    const lightbox = $("#lightbox");
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.classList.remove("modal-open");
  }

  function initLightbox() {
    const lightbox = $("#lightbox");
    if (!lightbox) return;

    $("#lightbox-close")?.addEventListener("click", closeLightbox);
    $("#lightbox-prev")?.addEventListener("click", () => {
      currentGalleryIdx = (currentGalleryIdx - 1 + CONFIG.gallery.length) % CONFIG.gallery.length;
      updateLightboxImage();
    });
    $("#lightbox-next")?.addEventListener("click", () => {
      currentGalleryIdx = (currentGalleryIdx + 1) % CONFIG.gallery.length;
      updateLightboxImage();
    });

    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    // Hỗ trợ vuốt trái/phải chuyển ảnh trên điện thoại
    let touchStartX = 0;
    lightbox.addEventListener(
      "touchstart",
      (e) => {
        touchStartX = e.changedTouches[0]?.clientX || 0;
      },
      { passive: true }
    );
    lightbox.addEventListener(
      "touchend",
      (e) => {
        const deltaX = (e.changedTouches[0]?.clientX || 0) - touchStartX;
        if (Math.abs(deltaX) > 45) {
          currentGalleryIdx =
            deltaX < 0
              ? (currentGalleryIdx + 1) % CONFIG.gallery.length
              : (currentGalleryIdx - 1 + CONFIG.gallery.length) % CONFIG.gallery.length;
          updateLightboxImage();
        }
      },
      { passive: true }
    );

    document.addEventListener("keydown", (e) => {
      if (lightbox.hidden) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") {
        currentGalleryIdx = (currentGalleryIdx - 1 + CONFIG.gallery.length) % CONFIG.gallery.length;
        updateLightboxImage();
      }
      if (e.key === "ArrowRight") {
        currentGalleryIdx = (currentGalleryIdx + 1) % CONFIG.gallery.length;
        updateLightboxImage();
      }
    });
  }

  /* ============================================================
     6. RSVP FORM & GUESTBOOK WISHES
     ============================================================ */
  function loadWishes() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_WISHES_KEY) || "[]");
      if (Array.isArray(saved) && saved.length) return saved;
    } catch (_) {
      // ignore storage errors
    }
    return CONFIG.initialWishes.slice();
  }

  function saveWishes(list) {
    try {
      localStorage.setItem(STORAGE_WISHES_KEY, JSON.stringify(list));
    } catch (_) {
      // ignore quota errors
    }
  }

  function renderWishes(wishes) {
    const listEl = $("#wishes-list");
    const countEl = $("#wishes-count");
    if (!listEl) return;

    if (countEl) {
      countEl.textContent = `${wishes.length} lời chúc yêu thương`;
    }

    listEl.innerHTML = wishes
      .map(
        (w) => `
        <article class="wish-item">
          <div class="wish-top">
            <span class="wish-author">${escapeHtml(w.name)}</span>
            <span class="wish-meta">${escapeHtml(w.side)} • ${escapeHtml(w.time)}</span>
          </div>
          <p class="wish-message">${escapeHtml(w.message)}</p>
        </article>
      `
      )
      .join("");
  }

  function initRsvp() {
    let wishes = loadWishes();
    renderWishes(wishes);

    const form = $("#rsvp-form");
    const feedback = $("#rsvp-feedback");
    const submitBtn = $("#rsvp-submit-btn");
    if (!form) return;

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const formData = new FormData(form);
      const name = String(formData.get("name") || "").trim();
      const side = String(formData.get("side") || "Nhà Trai");
      const guests = String(formData.get("guests") || "1");
      const attending = String(formData.get("attending") || "yes");
      const wish = String(formData.get("wish") || "").trim();

      if (!name) {
        if (feedback) feedback.textContent = "Vui lòng nhập họ tên quý khách trước khi gửi nhé.";
        $("#rsvp-name")?.focus();
        return;
      }

      if (submitBtn) submitBtn.disabled = true;
      if (feedback) feedback.textContent = "Đang gửi xác nhận của bạn...";

      const payload = {
        name,
        side,
        guests: attending === "yes" ? guests : "0",
        attending: attending === "yes" ? "Tham dự" : "Không thể tham dự",
        wish,
        submittedAt: new Date().toISOString(),
      };

      // Optional webhook (Google Apps Script / Formspree)
      if (CONFIG.rsvp.webhookUrl) {
        try {
          await fetch(CONFIG.rsvp.webhookUrl, {
            method: "POST",
            mode: "no-cors",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          });
        } catch (_) {
          // Proceed gracefully and keep local guestbook working
        }
      }

      // Add to live guestbook if guest left a wish (or generate warm default if attending)
      const now = new Date();
      const dateStr = `${String(now.getDate()).padStart(2, "0")}/${String(now.getMonth() + 1).padStart(
        2,
        "0"
      )}/${now.getFullYear()}`;

      const messageText =
        wish ||
        (attending === "yes"
          ? `Đã xác nhận tham dự (${guests} người). Chúc hai bạn trăm năm hạnh phúc!`
          : "Rất tiếc không thể tham dự, xin gửi lời chúc trăm năm hạnh phúc tới hai bạn!");

      wishes = [{ name, side, message: messageText, time: dateStr }, ...wishes];
      saveWishes(wishes);
      renderWishes(wishes);

      form.reset();
      if (submitBtn) submitBtn.disabled = false;
      if (feedback) {
        feedback.textContent =
          attending === "yes"
            ? `Cảm ơn ${name}! Chúng mình rất mong được đón tiếp bạn trong ngày vui.`
            : `Cảm ơn ${name} đã gửi lời chúc phúc ấm áp tới chúng mình!`;
      }
      showToast("Đã gửi xác nhận & lời chúc thành công!");
    });
  }

  /* ============================================================
     7. GIFT QR MODAL & SHARE LINK HELPER MODAL
     ============================================================ */
  function renderGiftBody(sideKey) {
    const body = $("#gift-modal-body");
    const info = CONFIG.gifts[sideKey];
    if (!body || !info) return;

    const qrUrl =
      info.qrImage ||
      `https://img.vietqr.io/image/${encodeURIComponent(info.bankId)}-${encodeURIComponent(
        info.accountNumber
      )}-compact2.png?accountName=${encodeURIComponent(info.accountName)}&addInfo=${encodeURIComponent(
        `Mung cuoi ${CONFIG.couple.groom.shortName} ${CONFIG.couple.bride.shortName}`
      )}`;

    body.innerHTML = `
      <div class="gift-qr-wrap">
        <img src="${escapeHtml(qrUrl)}" alt="Mã QR ngân hàng ${escapeHtml(info.bankName)}" id="gift-qr-img" />
      </div>
      <div class="gift-info-list">
        <div class="gift-info-row"><span>Ngân hàng</span><strong>${escapeHtml(info.bankName)}</strong></div>
        <div class="gift-info-row"><span>Số tài khoản</span><strong>${escapeHtml(info.accountNumber)}</strong></div>
        <div class="gift-info-row"><span>Chủ tài khoản</span><strong>${escapeHtml(info.accountName)}</strong></div>
        <div class="gift-info-row"><span>Chi nhánh</span><strong>${escapeHtml(info.branch)}</strong></div>
      </div>
      <button type="button" class="btn-primary btn-full" id="copy-account-btn">
        Sao Chép Số Tài Khoản
      </button>
    `;

    const qrImg = $("#gift-qr-img", body);
    if (qrImg) {
      qrImg.addEventListener("error", () => {
        qrImg.parentElement.innerHTML = `
          <div class="gift-qr-fallback">
            <strong style="display:block;color:var(--crimson-deep);margin-bottom:6px;">${escapeHtml(info.bankName)}</strong>
            <span>STK: ${escapeHtml(info.accountNumber)}</span><br/>
            <span>${escapeHtml(info.accountName)}</span>
          </div>
        `;
      });
    }

    $("#copy-account-btn", body)?.addEventListener("click", async () => {
      const ok = await copyToClipboard(info.accountNumber);
      showToast(ok ? `Đã sao chép STK: ${info.accountNumber}` : "Không thể sao chép tự động, vui lòng chép thủ công.");
    });
  }

  function openModal(modalEl) {
    if (!modalEl) return;
    modalEl.hidden = false;
    document.body.classList.add("modal-open");
  }

  function closeModal(modalEl) {
    if (!modalEl) return;
    modalEl.hidden = true;
    document.body.classList.remove("modal-open");
  }

  function initModals() {
    const giftModal = $("#gift-modal");
    const shareModal = $("#share-modal");

    // Open gift modal
    $$("[data-open-gift]").forEach((btn) => {
      btn.addEventListener("click", () => {
        renderGiftBody("groom");
        $$(".gift-tab", giftModal).forEach((tab) => {
          const isGroom = tab.dataset.giftTab === "groom";
          tab.classList.toggle("active", isGroom);
          tab.setAttribute("aria-selected", String(isGroom));
        });
        openModal(giftModal);
      });
    });

    // Gift tabs
    $$(".gift-tab", giftModal).forEach((tab) => {
      tab.addEventListener("click", () => {
        const key = tab.dataset.giftTab;
        $$(".gift-tab", giftModal).forEach((t) => {
          const active = t === tab;
          t.classList.toggle("active", active);
          t.setAttribute("aria-selected", String(active));
        });
        renderGiftBody(key);
      });
    });

    // Share link helper modal
    const shareInput = $("#share-guest-input");
    const shareOutput = $("#share-url-output");
    const updateSharePreview = () => {
      if (!shareOutput) return;
      const base = `${window.location.origin}${window.location.pathname}`;
      const val = shareInput ? shareInput.value.trim() : "";
      shareOutput.textContent = val ? `${base}?guest=${encodeURIComponent(val)}` : base;
    };

    $("#open-share-helper")?.addEventListener("click", () => {
      updateSharePreview();
      openModal(shareModal);
      setTimeout(() => shareInput?.focus(), 60);
    });

    shareInput?.addEventListener("input", updateSharePreview);

    $("#copy-share-url-btn")?.addEventListener("click", async () => {
      const url = shareOutput?.textContent || window.location.href;
      const ok = await copyToClipboard(url);
      showToast(ok ? "Đã sao chép đường link mời riêng!" : "Vui lòng chọn và sao chép đường link.");
    });

    // Generic modal close handlers
    [giftModal, shareModal].forEach((modal) => {
      if (!modal) return;
      $$("[data-close-modal]", modal).forEach((el) => {
        el.addEventListener("click", () => closeModal(modal));
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (giftModal && !giftModal.hidden) closeModal(giftModal);
        if (shareModal && !shareModal.hidden) closeModal(shareModal);
      }
    });
  }

  /* ============================================================
     8. AMBIENT MUSIC (CUSTOM MP3 OR SERENE PENTATONIC SYNTH)
     ============================================================ */
  let isMusicPlaying = false;
  let audioCtx = null;
  let synthTimer = null;
  let noteStep = 0;

  // D-major pentatonic scale inspired by gentle Vietnamese đàn tranh / harp
  const MELODY_NOTES = [
    293.66, 329.63, 369.99, 440.0, 587.33, 440.0, 369.99, 329.63,
    293.66, 440.0, 493.88, 587.33, 659.25, 587.33, 440.0, 369.99,
  ];

  function pluckNote(freq) {
    if (!audioCtx || audioCtx.state !== "running") return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const osc2 = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, now);
    osc2.type = "sine";
    osc2.frequency.setValueAtTime(freq * 2, now);

    const subGain = audioCtx.createGain();
    subGain.gain.setValueAtTime(0.18, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.055, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.2);

    osc.connect(gain);
    osc2.connect(subGain);
    subGain.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(now);
    osc2.start(now);
    osc.stop(now + 2.3);
    osc2.stop(now + 2.3);
  }

  function startMusicSafely() {
    if (isMusicPlaying) return;
    const audioEl = $("#bg-audio");
    const btn = $("#music-toggle-btn");

    if (CONFIG.music.src && audioEl) {
      audioEl.src = CONFIG.music.src;
      audioEl.volume = 0.45;
      audioEl
        .play()
        .then(() => {
          isMusicPlaying = true;
          btn?.classList.add("is-playing");
        })
        .catch(() => {});
      return;
    }

    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!audioCtx) audioCtx = new AudioCtx();
      if (audioCtx.state === "suspended") audioCtx.resume();

      isMusicPlaying = true;
      btn?.classList.add("is-playing");
      pluckNote(MELODY_NOTES[noteStep % MELODY_NOTES.length]);
      noteStep++;
      synthTimer = setInterval(() => {
        pluckNote(MELODY_NOTES[noteStep % MELODY_NOTES.length]);
        noteStep++;
      }, 1150);
    } catch (_) {
      // ignore audio context restrictions
    }
  }

  function stopMusic() {
    const audioEl = $("#bg-audio");
    const btn = $("#music-toggle-btn");
    if (audioEl && !audioEl.paused) {
      audioEl.pause();
    }
    if (synthTimer) {
      clearInterval(synthTimer);
      synthTimer = null;
    }
    isMusicPlaying = false;
    btn?.classList.remove("is-playing");
  }

  function initMusicControl() {
    const btn = $("#music-toggle-btn");
    if (!btn) return;
    btn.addEventListener("click", () => {
      if (isMusicPlaying) {
        stopMusic();
        showToast("Đã tắt nhạc nền");
      } else {
        startMusicSafely();
        showToast(`Đang phát: ${CONFIG.music.title}`);
      }
    });
  }

  /* ============================================================
     9. SUBTLE FLOATING LOTUS PETALS & GOLD SPECKS CANVAS
     ============================================================ */
  function initPetalsCanvas() {
    if (prefersReducedMotion) return;
    const canvas = $("#petals-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const count = Math.min(22, Math.max(10, Math.floor(width / 75)));
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: 3 + Math.random() * 4.5,
      speedY: 0.35 + Math.random() * 0.55,
      speedX: -0.25 + Math.random() * 0.5,
      angle: Math.random() * Math.PI * 2,
      spin: -0.012 + Math.random() * 0.024,
      isGold: Math.random() > 0.45,
      alpha: 0.16 + Math.random() * 0.24,
    }));

    window.addEventListener(
      "resize",
      () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
      },
      { passive: true }
    );

    function draw() {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.y += p.speedY;
        p.x += p.speedX + Math.sin(p.y * 0.01) * 0.25;
        p.angle += p.spin;

        if (p.y > height + 16) {
          p.y = -16;
          p.x = Math.random() * width;
        }
        if (p.x > width + 16) p.x = -16;
        if (p.x < -16) p.x = width + 16;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.globalAlpha = p.alpha;

        if (p.isGold) {
          ctx.fillStyle = "#D8B467";
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.48, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Subtle lotus petal silhouette
          ctx.fillStyle = "#E8B7B2";
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size, p.size * 0.52, 0, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
      requestAnimationFrame(draw);
    }

    requestAnimationFrame(draw);
  }

  /* ============================================================
     BOOTSTRAP
     ============================================================ */
  document.addEventListener("DOMContentLoaded", () => {
    hydratePage();
    initEnvelope();
    initCountdown();
    initNavigation();
    initScrollReveal();
    initLightbox();
    initRsvp();
    initModals();
    initMusicControl();
    initPetalsCanvas();
  });
})();
