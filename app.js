(() => {
  const config = window.SITE_CONFIG || {};
  const events = Array.isArray(window.EVENTS) ? window.EVENTS : [];

  // Apply site text
  const siteTitleEl = document.getElementById("site-title");
  const footerTitleEl = document.getElementById("footer-title");
  const entryCountEl = document.getElementById("entry-count");
  const eyebrowEl = document.querySelector(".eyebrow");
  const headlineEl = document.querySelector(".intro-title");
  const leadEl = document.querySelector(".intro-lead");

  if (config.title) {
    document.title = config.title;
    if (siteTitleEl) siteTitleEl.textContent = config.title;
    if (footerTitleEl) footerTitleEl.textContent = config.title;
  }
  if (config.eyebrow && eyebrowEl) eyebrowEl.textContent = config.eyebrow;
  if (config.headline && headlineEl) headlineEl.textContent = config.headline;
  if (config.lead && leadEl) leadEl.textContent = config.lead;

  if (entryCountEl) {
    const padded = String(events.length).padStart(2, "0");
    entryCountEl.textContent = `${padded} ${events.length === 1 ? "Entry" : "Entries"}`;
  }

  // Flat gallery list for lightbox navigation across events
  const allMedia = [];
  const container = document.getElementById("events-container");

  function createMediaFigure(item, eventTitle, isFeatured) {
    const globalIndex = allMedia.push({ ...item, eventTitle }) - 1;

    const figure = document.createElement("figure");
    figure.className = "media-item";
    if (item.type === "video") figure.classList.add("is-video");

    const button = document.createElement("button");
    button.type = "button";
    button.className = "media-trigger";
    button.setAttribute("aria-label", item.caption || item.alt || `Open media from ${eventTitle}`);
    button.addEventListener("click", () => openLightbox(globalIndex));

    const frame = document.createElement("div");
    frame.className = "media-frame";
    if (item.aspect) {
      frame.style.aspectRatio = item.aspect;
    }

    if (item.type === "video") {
      frame.classList.add("video-frame");
      const video = document.createElement("video");
      video.src = `${item.src}#t=0.2`;
      if (item.poster) video.poster = item.poster;
      video.preload = "metadata";
      video.muted = true;
      video.playsInline = true;
      frame.appendChild(video);

      const badge = document.createElement("span");
      badge.className = "video-badge";
      badge.setAttribute("aria-hidden", "true");
      badge.textContent = "▶";
      frame.appendChild(badge);

      if (item.duration) {
        const dur = document.createElement("span");
        dur.className = "video-duration";
        dur.textContent = item.duration;
        frame.appendChild(dur);
      }
    } else {
      const img = document.createElement("img");
      img.src = item.src;
      img.alt = item.alt || eventTitle;
      img.loading = isFeatured ? "eager" : "lazy";
      img.decoding = "async";
      if (item.position) img.style.objectPosition = item.position;
      frame.appendChild(img);
    }

    button.appendChild(frame);
    figure.appendChild(button);

    if (item.caption) {
      const figcaption = document.createElement("figcaption");
      figcaption.className = "media-caption";
      figcaption.textContent = item.caption;
      figure.appendChild(figcaption);
    }

    return figure;
  }

  events.forEach((event) => {
    const section = document.createElement("article");
    section.className = "event-entry";
    section.id = event.id;

    // Header
    const header = document.createElement("div");
    header.className = "event-header";

    const meta = document.createElement("div");
    meta.className = "event-meta";

    if (event.number) {
      const num = document.createElement("span");
      num.className = "event-number";
      num.textContent = event.number;
      meta.appendChild(num);
    }

    if (event.category) {
      const cat = document.createElement("span");
      cat.className = "event-category";
      cat.textContent = event.category;
      meta.appendChild(cat);
    }

    if (event.date || event.location) {
      const extra = document.createElement("span");
      extra.className = "event-date";
      extra.textContent = [event.date, event.location].filter(Boolean).join(" · ");
      meta.appendChild(extra);
    }

    const body = document.createElement("div");
    body.className = "event-body";

    const title = document.createElement("h2");
    title.className = "event-title";
    title.textContent = event.title;
    body.appendChild(title);

    if (event.description) {
      const desc = document.createElement("p");
      desc.className = "event-description";
      desc.textContent = event.description;
      body.appendChild(desc);
    }

    header.appendChild(meta);
    header.appendChild(body);
    section.appendChild(header);

    // Media layout: separate photos & short video clips cleanly
    const items = Array.isArray(event.media) ? event.media : [];
    const photos = items.filter((m) => m.type !== "video");
    const videos = items.filter((m) => m.type === "video");

    if (photos.length > 0 || videos.length > 0) {
      const stack = document.createElement("div");
      stack.className = "media-stack";

      if (photos.length > 0) {
        const featuredIndex = photos.findIndex((m) => m.featured);
        const isPortrait = (m) => {
          if (!m.aspect) return false;
          const parts = String(m.aspect).split("/").map(Number);
          return parts.length === 2 && parts[0] > 0 && parts[1] > parts[0];
        };
        const landscapePhotos = photos.filter((m) => !isPortrait(m));
        const portraitPhotos = photos.filter((m) => isPortrait(m));

        if (photos.length === 1 && isPortrait(photos[0])) {
          const singleFig = createMediaFigure(photos[0], event.title, true);
          singleFig.classList.add("is-single-portrait");
          stack.appendChild(singleFig);
        } else if (featuredIndex < 0 && landscapePhotos.length === 0 && portraitPhotos.length > 1) {
          if (portraitPhotos.length === 5) {
            const topRow = document.createElement("div");
            topRow.className = "media-grid portrait-grid cols-2";
            portraitPhotos.slice(0, 2).forEach((m) => topRow.appendChild(createMediaFigure(m, event.title, true)));
            stack.appendChild(topRow);

            const bottomRow = document.createElement("div");
            bottomRow.className = "media-grid portrait-grid cols-3";
            portraitPhotos.slice(2).forEach((m) => bottomRow.appendChild(createMediaFigure(m, event.title, false)));
            stack.appendChild(bottomRow);
          } else {
            const portGrid = document.createElement("div");
            const portCols = portraitPhotos.length === 2 || portraitPhotos.length === 4 ? "cols-2" : "cols-3";
            portGrid.className = `media-grid portrait-grid ${portCols}`;
            portraitPhotos.forEach((m) => portGrid.appendChild(createMediaFigure(m, event.title, false)));
            stack.appendChild(portGrid);
          }
        } else if (featuredIndex < 0 && photos.length === 2) {
          const pairGrid = document.createElement("div");
          pairGrid.className = "media-grid cols-2";
          photos.forEach((m) => pairGrid.appendChild(createMediaFigure(m, event.title, true)));
          stack.appendChild(pairGrid);
        } else if (featuredIndex < 0 && landscapePhotos.length > 0 && portraitPhotos.length > 0) {
          const landGrid = document.createElement("div");
          const landCols = landscapePhotos.length === 2 || landscapePhotos.length === 4 ? "cols-2" : "cols-3";
          landGrid.className = `media-grid ${landCols}`;
          landscapePhotos.forEach((m, i) => landGrid.appendChild(createMediaFigure(m, event.title, i < 3)));
          stack.appendChild(landGrid);

          if (portraitPhotos.length === 1) {
            const singlePort = createMediaFigure(portraitPhotos[0], event.title, false);
            singlePort.classList.add("is-single-portrait");
            stack.appendChild(singlePort);
          } else {
            const portGrid = document.createElement("div");
            const portCols = portraitPhotos.length === 2 || portraitPhotos.length === 4 ? "cols-2" : "cols-3";
            portGrid.className = `media-grid portrait-grid ${portCols}`;
            portraitPhotos.forEach((m) => portGrid.appendChild(createMediaFigure(m, event.title, false)));
            stack.appendChild(portGrid);
          }
        } else {
          const leadIndex = featuredIndex >= 0 ? featuredIndex : 0;
          const leadItem = photos[leadIndex];
          const restItems = photos.filter((_, i) => i !== leadIndex);

          stack.appendChild(createMediaFigure(leadItem, event.title, true));

          if (restItems.length === 1 && isPortrait(restItems[0])) {
            const singleRest = createMediaFigure(restItems[0], event.title, false);
            singleRest.classList.add("is-single-portrait");
            stack.appendChild(singleRest);
          } else if (restItems.length > 0) {
            const grid = document.createElement("div");
            const colClass = restItems.length === 2 || restItems.length === 4 ? "cols-2" : "cols-3";
            grid.className = `media-grid ${colClass}`;
            restItems.forEach((m) => grid.appendChild(createMediaFigure(m, event.title, false)));
            stack.appendChild(grid);
          }
        }
      }

      if (videos.length > 0) {
        const clipsBlock = document.createElement("div");
        clipsBlock.className = "clips-section";
        if (photos.length === 0) clipsBlock.classList.add("is-standalone");

        if (photos.length > 0) {
          const clipsLabel = document.createElement("p");
          clipsLabel.className = "clips-label";
          clipsLabel.textContent = videos.length === 1 ? "Short Clip" : "Short Clips";
          clipsBlock.appendChild(clipsLabel);
        }

        const clipsGrid = document.createElement("div");
        clipsGrid.className = "clips-grid";
        if (videos.length === 5) {
          clipsGrid.classList.add("cols-5");
        } else if (videos.length >= 3 && videos.length % 3 === 0) {
          clipsGrid.classList.add("cols-3");
        }
        videos.forEach((v) => {
          const fig = createMediaFigure(v, event.title, false);
          if (v.aspect === "9/16" || v.aspect === "3/4" || v.aspect === "4/5") {
            fig.classList.add("is-portrait");
          }
          clipsGrid.appendChild(fig);
        });

        clipsBlock.appendChild(clipsGrid);
        stack.appendChild(clipsBlock);
      }

      section.appendChild(stack);
    }

    container.appendChild(section);
  });

  // Lightbox
  const lightbox = document.getElementById("lightbox");
  const lightboxWrap = document.getElementById("lightbox-media-wrap");
  const lightboxCounter = document.getElementById("lightbox-counter");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxEvent = document.getElementById("lightbox-event");
  const closeBtn = document.getElementById("lightbox-close");
  const prevBtn = document.getElementById("lightbox-prev");
  const nextBtn = document.getElementById("lightbox-next");
  let currentIndex = 0;
  let lastFocused = null;

  function renderLightboxItem() {
    const item = allMedia[currentIndex];
    if (!item) return;

    const oldVideo = lightboxWrap.querySelector("video");
    if (oldVideo) oldVideo.pause();

    lightboxWrap.innerHTML = "";
    if (item.type === "video") {
      const video = document.createElement("video");
      video.src = item.src;
      if (item.poster) video.poster = item.poster;
      video.controls = true;
      video.autoplay = true;
      video.playsInline = true;
      lightboxWrap.appendChild(video);
    } else {
      const img = document.createElement("img");
      img.src = item.src;
      img.alt = item.alt || item.eventTitle;
      lightboxWrap.appendChild(img);
    }

    lightboxCounter.textContent = `${currentIndex + 1} / ${allMedia.length}`;
    lightboxCaption.textContent = item.caption || "";
    lightboxEvent.textContent = item.eventTitle || "";

    const single = allMedia.length <= 1;
    prevBtn.style.visibility = single ? "hidden" : "visible";
    nextBtn.style.visibility = single ? "hidden" : "visible";
  }

  function openLightbox(index) {
    lastFocused = document.activeElement;
    currentIndex = index;
    renderLightboxItem();
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("lightbox-open");
    closeBtn.focus();
  }

  function closeLightbox() {
    const activeVideo = lightboxWrap.querySelector("video");
    if (activeVideo) activeVideo.pause();
    lightboxWrap.innerHTML = "";
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("lightbox-open");
    if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
  }

  function stepLightbox(delta) {
    if (allMedia.length <= 1) return;
    currentIndex = (currentIndex + delta + allMedia.length) % allMedia.length;
    renderLightboxItem();
  }

  closeBtn.addEventListener("click", closeLightbox);
  prevBtn.addEventListener("click", () => stepLightbox(-1));
  nextBtn.addEventListener("click", () => stepLightbox(1));

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox || e.target.classList.contains("lightbox-stage")) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("is-open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") stepLightbox(-1);
    if (e.key === "ArrowRight") stepLightbox(1);
  });

  // Print / Save PDF
  const printBtn = document.getElementById("print-btn");
  if (printBtn) {
    printBtn.addEventListener("click", () => window.print());
  }
})();
