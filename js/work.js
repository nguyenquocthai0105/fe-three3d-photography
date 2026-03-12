// js/work.js — UPGRADED v3.0

// js/work.js — UPGRADED v3.1

const SIZES = ["large", "medium", "small", "full", "medium", "large", "small"];
const DIRECTIONS = ["from-left", "from-top", "from-right", "from-bottom"];

const generateAlbumData = (count, startId, albumPrefix) => {
  return Array.from({ length: count }, (_, i) => ({
    id: (startId + i).toString().padStart(2, "0"),
    title: `${albumPrefix} PIECE ${i + 1}`,
    img: `https://picsum.photos/800/1000?random=${startId + i}`,
    size: SIZES[i % SIZES.length],
    direction: DIRECTIONS[i % DIRECTIONS.length],
  }));
};

const ALBUM_1 = generateAlbumData(13, 1, "DARK");
const ALBUM_2 = generateAlbumData(14, 14, "NEON");

export function initGallery() {
  const content = document.getElementById("gallery-content");
  const scroller = document.getElementById("horizontal-wrapper");

  /* ─── RENDER HTML ────────────────────────────────────────────── */
  const renderAlbum = (data, name, idx) => {
    let photos = "";
    data.forEach((item, i) => {
      photos += `
            <div class="photo-wrapper ${item.size} ${item.direction}"
                 data-index="${i}" data-album="${idx}">
                <div class="photo-frame">
                    <img src="${item.img}" alt="${item.title}" loading="lazy">
                    <div class="photo-overlay">
                        <div class="overlay-body">
                            <span class="ov-id">${item.id}</span>
                            <span class="ov-title">${item.title}</span>
                            <div class="ov-line"></div>
                        </div>
                    </div>
                </div>
                <div class="photo-meta">
                    <span class="meta-id">${item.id}</span>
                    <span class="meta-title">${item.title}</span>
                </div>
            </div>`;
    });
    return `
        <section class="album-section" data-album="${idx}">
            <div class="album-badge">
                <span class="badge-num">0${idx}</span>
                <div class="badge-sep"></div>
                <span class="badge-name">${name}</span>
            </div>
            <div class="album-photos">${photos}</div>
        </section>`;
  };

  content.innerHTML =
    renderAlbum(ALBUM_1, "COLLECTION . 01", 1) +
    renderAlbum(ALBUM_2, "COLLECTION . 02", 2);

  /* ─── UI WIDGETS ─────────────────────────────────────────────── */

  // 1. Progress bar
  const progressTrack = Object.assign(document.createElement("div"), {
    id: "progress-track",
  });
  const progressFill = Object.assign(document.createElement("div"), {
    id: "progress-fill",
  });
  progressTrack.appendChild(progressFill);
  document.body.appendChild(progressTrack);

  // 2. Album counter (top-right)
  const albumBadge = document.createElement("div");
  albumBadge.id = "album-counter";
  albumBadge.innerHTML = `<span class="ac-label">ALBUM</span><strong id="ac-num">01</strong>`;
  document.body.appendChild(albumBadge);

  // 3. Photo index (bottom-right)
  const photoIndex = Object.assign(document.createElement("div"), {
    id: "photo-index",
  });
  document.body.appendChild(photoIndex);

  // 4. Scroll hint
  const scrollHint = document.createElement("div");
  scrollHint.id = "scroll-hint";
  scrollHint.innerHTML = `<span>SCROLL</span><div class="hint-arrow" id="hint-arrow">→</div>`;
  document.body.appendChild(scrollHint);
  setTimeout(() => scrollHint.classList.add("hidden"), 3500);

  // 5. Back-to-Album-I button
  const backBtn = document.createElement("button");
  backBtn.id = "btn-return";
  backBtn.innerHTML = `<span class="br-arrow">←</span><span class="br-text">RETURN TO ALBUM I</span>`;
  document.body.appendChild(backBtn);

  // 6. Custom cursor
  const cursorEl = document.createElement("div");
  cursorEl.id = "studio-cursor";
  cursorEl.innerHTML = `<div class="c-dot"></div><div class="c-ring"></div>`;
  document.body.appendChild(cursorEl);

  // ── 7. VIEW TOGGLE — bottom-left, trên back-home ──────────────
  const viewToggle = document.createElement("button");
  viewToggle.id = "btn-view-toggle";
  viewToggle.setAttribute("aria-label", "Toggle view direction");
  viewToggle.innerHTML = `
        <span class="vt-icon" aria-hidden="true">
            <!-- Icon ngang (default) -->
            <svg class="icon-h" width="16" height="16" viewBox="0 0 16 16" fill="none"
                 xmlns="http://www.w3.org/2000/svg">
                <rect x="0" y="2"  width="16" height="2.5" rx="1" fill="currentColor"/>
                <rect x="0" y="6.8" width="11" height="2.5" rx="1" fill="currentColor"/>
                <rect x="0" y="11.5" width="13" height="2.5" rx="1" fill="currentColor"/>
                <path d="M13 7.4 L16 9 L13 10.6" fill="currentColor"/>
            </svg>
            <!-- Icon dọc (active) -->
            <svg class="icon-v" width="16" height="16" viewBox="0 0 16 16" fill="none"
                 xmlns="http://www.w3.org/2000/svg" style="display:none">
                <rect x="2"    y="0"  width="2.5" height="16" rx="1" fill="currentColor"/>
                <rect x="6.75" y="0"  width="2.5" height="11" rx="1" fill="currentColor"/>
                <rect x="11.5" y="0"  width="2.5" height="13" rx="1" fill="currentColor"/>
                <path d="M7.4 13 L9 16 L10.6 13" fill="currentColor"/>
            </svg>
        </span>
        <span class="vt-label">VERTICAL</span>`;
  document.body.appendChild(viewToggle);

  // ── 8. CONTACT GROUP — bottom-right, trên photo-index ─────────
  // ── 8. CONTACT GROUP — bottom-right, trên photo-index ─────────
  const contactGroup = document.createElement("div");
  contactGroup.id = "contact-group";
// ✅ MỚI — thay toàn bộ contactGroup.innerHTML
contactGroup.innerHTML = `
    <a href="https://zalo.me/0000000000"
       target="_blank" rel="noopener"
       class="contact-btn" id="btn-zalo"
       aria-label="Liên hệ qua Zalo">
        <span class="cb-icon">
            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Icon_of_Zalo.svg/2048px-Icon_of_Zalo.svg.png"
                 alt="Zalo" class="cb-img">
        </span>
        <span class="cb-label">ZALO</span>
    </a>
    <a href="https://m.me/tenfacebook"
       target="_blank" rel="noopener"
       class="contact-btn" id="btn-message"
       aria-label="Nhắn tin Messenger">
        <span class="cb-icon">
            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/be/Facebook_Messenger_logo_2020.svg/2048px-Facebook_Messenger_logo_2020.svg.png"
                 alt="Messenger" class="cb-img">
        </span>
        <span class="cb-label">MESSENGER</span>
    </a>`;

  document.body.appendChild(contactGroup);

  document.body.appendChild(contactGroup);

  /* ─── INTERSECTION OBSERVER ──────────────────────────────────── */
  const photoEls = Array.from(document.querySelectorAll(".photo-wrapper"));

  const entryObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("in-view");
        else entry.target.classList.remove("in-view");
      });
    },
    { root: null, rootMargin: "0px -8% 0px -8%", threshold: 0.12 },
  );

  photoEls.forEach((el) => entryObserver.observe(el));

  const lastPhoto = document.querySelector(
    '[data-album="2"] .photo-wrapper:last-child',
  );
  const endObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        backBtn.classList.toggle("show", entry.isIntersecting);
      });
    },
    { threshold: 0.4 },
  );
  if (lastPhoto) endObserver.observe(lastPhoto);

  /* ─── SMOOTH HORIZONTAL SCROLL (lerp) ───────────────────────── */
  let targetX = 0;
  let currentX = 0;
  let rafId = null;
  let isVertical = false; // ← trạng thái chế độ xem

  const lerp = (a, b, t) => a + (b - a) * t;

  const tick = () => {
    currentX = lerp(currentX, targetX, 0.08);
    scroller.scrollLeft = currentX;

    const maxScroll = scroller.scrollWidth - scroller.clientWidth;
    const pct = maxScroll > 0 ? (currentX / maxScroll) * 100 : 0;
    progressFill.style.width = pct + "%";

    const album2El = document.querySelector('.album-section[data-album="2"]');
    if (album2El) {
      const r = album2El.getBoundingClientRect();
      document.getElementById("ac-num").textContent =
        r.left < window.innerWidth * 0.55 ? "02" : "01";
    }

    const visible = photoEls.filter((el) => el.classList.contains("in-view"));
    if (visible.length) {
      const first = visible[0];
      const albumIdx = first.dataset.album;
      const pIdx = parseInt(first.dataset.index) + 1;
      const total = albumIdx === "1" ? ALBUM_1.length : ALBUM_2.length;
      photoIndex.textContent = `${String(pIdx).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
    }

    if (Math.abs(targetX - currentX) > 0.5) {
      rafId = requestAnimationFrame(tick);
    } else {
      currentX = targetX;
      rafId = null;
    }
  };

  const requestTick = () => {
    if (!rafId) rafId = requestAnimationFrame(tick);
  };

  // Wheel → horizontal (bị vô hiệu khi vertical mode)
  window.addEventListener(
    "wheel",
    (e) => {
      if (window.innerWidth <= 1024) return;
      if (isVertical) return; // nhường cho native scroll
      e.preventDefault();
      const max = scroller.scrollWidth - scroller.clientWidth;
      targetX = Math.max(0, Math.min(targetX + e.deltaY * 2.2, max));
      requestTick();
    },
    { passive: false },
  );

  // Keyboard
  window.addEventListener("keydown", (e) => {
    if (isVertical) return;
    const max = scroller.scrollWidth - scroller.clientWidth;
    const step = window.innerWidth * 0.31;
    if (e.key === "ArrowRight") {
      targetX = Math.min(targetX + step, max);
      requestTick();
    }
    if (e.key === "ArrowLeft") {
      targetX = Math.max(targetX - step, 0);
      requestTick();
    }
  });

  // Touch drag (mobile)
  let touchStartX = 0,
    touchScrollStart = 0;
  scroller.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.touches[0].pageX;
      touchScrollStart = scroller.scrollLeft;
      targetX = touchScrollStart;
    },
    { passive: true },
  );
  scroller.addEventListener(
    "touchmove",
    (e) => {
      if (isVertical) return;
      const dx = touchStartX - e.touches[0].pageX;
      scroller.scrollLeft = touchScrollStart + dx;
      targetX = currentX = scroller.scrollLeft;
    },
    { passive: true },
  );

  /* ─── VERTICAL SCROLL: progress bar update ───────────────────── */
  scroller.addEventListener("scroll", () => {
    if (!isVertical) return;
    const maxV = scroller.scrollHeight - scroller.clientHeight;
    const pct = maxV > 0 ? (scroller.scrollTop / maxV) * 100 : 0;
    progressFill.style.width = pct + "%";
  });

  /* ─── VIEW TOGGLE ────────────────────────────────────────────── */
  viewToggle.addEventListener("click", () => {
    isVertical = !isVertical;
    document.body.classList.toggle("vertical-mode", isVertical);

    // Đổi icon & label
    const iconH = viewToggle.querySelector(".icon-h");
    const iconV = viewToggle.querySelector(".icon-v");
    const label = viewToggle.querySelector(".vt-label");

    if (isVertical) {
      iconH.style.display = "none";
      iconV.style.display = "block";
      label.textContent = "HORIZONTAL";
      scroller.scrollTop = 0;
      // Đổi hint arrow
      const hintArrow = document.getElementById("hint-arrow");
      if (hintArrow) hintArrow.textContent = "↓";
    } else {
      iconH.style.display = "block";
      iconV.style.display = "none";
      label.textContent = "VERTICAL";
      targetX = 0;
      currentX = 0;
      scroller.scrollLeft = 0;
      requestTick();
      const hintArrow = document.getElementById("hint-arrow");
      if (hintArrow) hintArrow.textContent = "→";
    }
  });

  /* ─── BACK TO ALBUM I ────────────────────────────────────────── */
  backBtn.addEventListener("click", () => {
    if (isVertical) {
      scroller.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      targetX = 0;
      requestTick();
    }
    backBtn.classList.remove("show");
  });

  /* ─── CUSTOM CURSOR ──────────────────────────────────────────── */
  const dot = cursorEl.querySelector(".c-dot");
  const ring = cursorEl.querySelector(".c-ring");
  let mx = 0,
    my = 0,
    rx = 0,
    ry = 0;

  document.addEventListener("mousemove", (e) => {
    mx = e.clientX;
    my = e.clientY;
  });

  const moveCursor = () => {
    dot.style.left = mx + "px";
    dot.style.top = my + "px";
    rx = lerp(rx, mx, 0.14);
    ry = lerp(ry, my, 0.14);
    ring.style.left = rx + "px";
    ring.style.top = ry + "px";
    requestAnimationFrame(moveCursor);
  };
  moveCursor();

  photoEls.forEach((el) => {
    el.addEventListener("mouseenter", () => cursorEl.classList.add("hovered"));
    el.addEventListener("mouseleave", () =>
      cursorEl.classList.remove("hovered"),
    );
  });

  // Cursor hover cho các nút mới
  [
    backBtn,
    viewToggle,
    document.getElementById("btn-zalo"),
    document.getElementById("btn-message"),
  ].forEach((el) => {
    if (!el) return;
    el.addEventListener("mouseenter", () => cursorEl.classList.add("on-btn"));
    el.addEventListener("mouseleave", () =>
      cursorEl.classList.remove("on-btn"),
    );
  });
}
