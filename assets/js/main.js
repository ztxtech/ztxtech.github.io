(function () {
  "use strict";

  const root = document.documentElement;
  const theme = document.getElementById("theme-toggle");
  const progress = document.querySelector(".reading-progress");
  const backToTop = document.getElementById("back-to-top");
  const filter = document.getElementById("paper-filter");
  const sections = Array.from(document.querySelectorAll("#site-nav a"), link => ({
    link, target: document.getElementById(link.hash.slice(1))
  })).filter(entry => entry.target);
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  root.classList.replace("no-js", "js");

  function setTheme(dark) {
    root.dataset.theme = dark ? "dark" : "light";
    theme.setAttribute("aria-pressed", String(dark));
    document.querySelector('meta[name="theme-color"]').content = dark ? "#101114" : "#ffffff";
  }

  setTheme(root.dataset.theme === "dark");
  theme.hidden = false;
  theme.addEventListener("click", () => {
    setTheme(root.dataset.theme !== "dark");
    try {
      localStorage.setItem("ztxtech-theme", root.dataset.theme);
    } catch {}
  });

  function moveLens(control) {
    const bar = control.parentElement;
    const lens = bar.querySelector(".switcher__lens");
    lens.style.width = control.offsetWidth + "px";
    lens.style.transform = `translateX(${control.offsetLeft}px)`;
    if (!bar.classList.contains("ready")) {
      requestAnimationFrame(() => bar.classList.add("ready"));
    }
  }

  let active;
  let queued = false;
  let line = 0;

  function updatePosition() {
    queued = false;
    const range = root.scrollHeight - window.innerHeight;
    const fraction = range > 0 ? Math.min(1, Math.max(0, window.scrollY / range)) : 0;
    progress.style.transform = `scaleX(${fraction})`;
    if (backToTop) backToTop.hidden = window.scrollY < 460;
    let current = sections[0];
    for (const entry of sections) {
      if (entry.target.getBoundingClientRect().top <= line || fraction === 1) current = entry;
    }
    if (!current || active === current) return;
    for (const { link } of sections) link.removeAttribute("aria-current");
    active = current;
    current.link.setAttribute("aria-current", "location");
    moveLens(current.link);
  }

  function schedulePosition() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(updatePosition);
  }

  function refreshLayout() {
    const padding = parseFloat(window.getComputedStyle(root).scrollPaddingTop) || 0;
    line = Math.max(padding + 1, Math.min(180, window.innerHeight * 0.3));
    active = null;
    schedulePosition();
    if (filter) moveLens(filter.querySelector('[aria-pressed="true"]'));
  }

  if (filter) {
    const controls = Array.from(filter.querySelectorAll("button"));
    const groups = document.querySelectorAll(".papers");
    filter.hidden = false;

    function selectGroup(control) {
      const id = control.getAttribute("aria-controls");
      for (const group of groups) group.hidden = group.id !== id;
      for (const button of controls) button.setAttribute("aria-pressed", String(button === control));
      moveLens(control);
      schedulePosition();
    }

    function readGroup() {
      const id = location.hash.slice(1);
      const selected = controls.find(button => button.getAttribute("aria-controls") === id);
      if (selected) {
        selectGroup(selected);
        document.getElementById(id).scrollIntoView({ behavior: "instant" });
      }
    }

    for (const control of controls) {
      control.addEventListener("click", () => {
        selectGroup(control);
        history.replaceState(history.state, "", "#" + control.getAttribute("aria-controls"));
      });
    }
    selectGroup(controls[0]);
    readGroup();
    window.addEventListener("hashchange", readGroup);
  }

  const viewer = document.getElementById("figure-view");
  if (viewer && viewer.showModal) {
    const preview = viewer.querySelector("img");
    const caption = document.getElementById("figure-title");
    document.querySelectorAll(".paper-box-image img").forEach(image => {
      const title = image.closest(".paper-box").querySelector(".paper-box-text a").textContent;
      const button = document.createElement("button");
      button.type = "button";
      button.setAttribute("aria-label", "Enlarge figure for " + title);
      button.setAttribute("aria-haspopup", "dialog");
      image.replaceWith(button);
      button.append(image);
      button.addEventListener("click", () => {
        preview.src = image.src;
        caption.textContent = title;
        viewer.showModal();
      });
    });
    viewer.querySelector("button").addEventListener("click", () => viewer.close());
    viewer.addEventListener("click", event => {
      if (event.target === viewer) viewer.close();
    });
  }

  document.querySelectorAll(".glass, .paper-box").forEach(surface => {
    surface.addEventListener("pointermove", event => {
      if (reduced.matches || event.pointerType === "touch") return;
      const bounds = surface.getBoundingClientRect();
      surface.style.setProperty("--light-x", `${event.clientX - bounds.left}px`);
      surface.style.setProperty("--light-y", `${event.clientY - bounds.top}px`);
    });
  });

  document.querySelectorAll('a[href^="http"]').forEach(link => {
    if (link.hostname !== window.location.hostname) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
  });
  window.addEventListener("scroll", schedulePosition, { passive: true });
  window.addEventListener("resize", refreshLayout);
  window.addEventListener("load", refreshLayout);
  if (document.fonts) document.fonts.ready.then(refreshLayout);
  if (window.ResizeObserver) new ResizeObserver(schedulePosition).observe(document.body);
  refreshLayout();
})();
