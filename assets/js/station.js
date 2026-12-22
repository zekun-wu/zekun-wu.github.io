(() => {
  const all = (s, p = document) => [...p.querySelectorAll(s)],
    one = (s, p = document) => p.querySelector(s);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  for (const train of all(".platform")) {
    let timer;
    function run() {
      if (train.classList.contains("run")) return;
      train.classList.add("run");
      clearTimeout(timer);
      timer = setTimeout(
        () => train.classList.remove("run"),
        reduced.matches ? 300 : 2460,
      );
    }
    train.addEventListener("pointerenter", (e) => {
      if (e.pointerType === "mouse") run();
    });
    train.onclick = run;
  }
  for (const nav of all(".sw-nav")) {
    const marker = document.createElement("i");
    marker.className = "marker";
    nav.append(marker);
    let active = one(".is-active", nav),
      current = active;
    function move(a) {
      if (!nav.offsetWidth) {
        marker.classList.remove("ready");
        return;
      }
      if (!marker.classList.contains("ready")) {
        requestAnimationFrame(() =>
          requestAnimationFrame(() => marker.classList.add("ready")),
        );
      }
      current = a || active;
      marker.style.transform =
        "translate(" +
        Math.round(current.offsetLeft + current.offsetWidth / 2 - 12) +
        "px," +
        (current.offsetTop + current.offsetHeight - 5) +
        "px)";
    }
    for (const a of all("a", nav)) {
      a.onpointerenter = () => move(a);
      a.onfocus = () => move(a);
    }
    nav.onpointerleave = () =>
      move(
        nav.contains(document.activeElement) ? document.activeElement : active,
      );
    nav.onfocusout = () =>
      requestAnimationFrame(() => {
        if (!nav.contains(document.activeElement)) move(active);
      });
    new ResizeObserver(() => move(current)).observe(nav);
    addEventListener("hashchange", () => move(active));
    document.fonts.ready.then(() => move(active));
    move(active);
  }
  if (one(".sw-fork")) {
    const fork = one(".sw-fork"),
      line = document.createElement("i"),
      choices = all(".sw-fork-item", fork),
      phrases = all(".sw-hero-lede span");
    line.className = "route-line";
    fork.append(line);
    let fixed = -1,
      shown = -1;
    function trace(i) {
      shown = i;
      fork.classList.toggle("tracing", i >= 0);
      choices.forEach((c, j) => {
        c.classList.toggle("selected", i === j);
        phrases[j].classList.toggle("lit", i === j);
        one("button", c).setAttribute("aria-pressed", j === fixed);
      });
      let start = one(".sw-fork-root").getBoundingClientRect(),
        y = start.top + start.height / 2;
      line.style.top = y - fork.getBoundingClientRect().top + "px";
      line.style.height =
        i < 0
          ? "0px"
          : one(".sw-fork-branch", choices[i]).getBoundingClientRect().top -
            y +
            2 +
            "px";
    }
    choices.forEach((item, i) => {
      const b = one("button", item);
      b.onpointerenter = (e) => {
        if (e.pointerType !== "touch") trace(i);
      };
      b.onpointerleave = () => trace(fixed);
      b.onfocus = () => trace(i);
      b.onblur = () => trace(fixed);
      b.onclick = () => {
        fixed = fixed === i ? -1 : i;
        trace(fixed);
      };
    });
    new ResizeObserver(() => trace(shown)).observe(fork);
    document.addEventListener("pointerdown", (e) => {
      if (!fork.contains(e.target)) {
        fixed = -1;
        trace(-1);
      }
    });
    addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        fixed = -1;
        trace(-1);
      }
    });
  }
  if (!one("#teaser")) return;
  const figures = {
    "https://arxiv.org/abs/2609.13136": {
      caption: "Preprint · Fig. 1 · p. 1",
      alt: "Trace2Flow converts an agent execution into a reusable workflow.",
      url: "https://arxiv.org/pdf/2609.13136#page=1",
      src: "/images/paper-figures/2609.13136.webp",
    },
    "https://arxiv.org/abs/2607.00445": {
      caption: "Preprint · Fig. 1 · p. 2",
      alt: "A child explores a picture book with a gaze-informed reading assistant.",
      url: "https://arxiv.org/pdf/2607.00445#page=2",
      src: "/images/paper-figures/2607.00445.webp",
    },
    "https://ieeexplore.ieee.org/document/11620844": {
      caption: "Related preprint · Fig. 1 · p. 6",
      alt: "Two-step belief evaluation in the related preprint on detail and confidence.",
      url: "https://arxiv.org/pdf/2511.09667#page=6",
      src: "/images/paper-figures/2511.09667.webp",
    },
    "https://arxiv.org/abs/2602.08403": {
      caption: "Preprint · Fig. 1 · p. 5",
      alt: "Three stages of a simulated monitoring scenario with adaptive highlighting.",
      url: "https://arxiv.org/pdf/2602.08403#page=5",
      src: "/images/paper-figures/2602.08403.webp",
    },
    "https://dl.acm.org/doi/10.1145/3725841": {
      caption: "RelEYEance · Project graphic",
      alt: "The RelEYEance project graphic shows the gaze stream, clustering and reliance scores.",
      url: "https://www.collaborative-ai.org/publications/wu25_etra.pdf#page=1",
      src: "/images/paper-figures/wu25_etra.webp",
    },
    "https://arxiv.org/abs/2510.08777": {
      caption: "Preprint · Fig. 1 · p. 3",
      alt: "A drone monitoring interface with a low-battery alert.",
      url: "https://arxiv.org/pdf/2510.08777#page=3",
      src: "/images/paper-figures/2510.08777.webp",
    },
    "https://arxiv.org/abs/2404.14232": {
      caption: "Preprint · Fig. 1 · p. 5",
      alt: "Two highlighted web regions used in the HCEye study.",
      url: "https://arxiv.org/pdf/2404.14232#page=5",
      src: "/images/paper-figures/2404.14232.webp",
    },
    "https://dl.acm.org/doi/10.1145/3649902.3655652": {
      caption: "Preprint · Fig. 1 · p. 1",
      alt: "Monitoring display and saliency maps at three stages of a critical event.",
      url: "https://arxiv.org/pdf/2405.09695#page=1",
      src: "/images/paper-figures/2405.09695.webp",
    },
    "https://arxiv.org/abs/2311.00690": {
      caption: "Preprint · Fig. 1 · p. 1",
      alt: "Visual analysis in immersive and desktop environments.",
      url: "https://arxiv.org/pdf/2311.00690#page=1",
      src: "/images/paper-figures/2311.00690.webp",
    },
    "https://arxiv.org/abs/2204.04527": {
      caption: "Preprint · Fig. 2 · p. 8",
      alt: "Chart comparing classification accuracy and training time across kernel counts.",
      url: "https://arxiv.org/pdf/2204.04527#page=8",
      src: "/images/paper-figures/2204.04527.webp",
    },
    "https://www.atlantis-press.com/proceedings/icmesd-18/25898693": {
      caption: "Paper · Fig. 1 · p. 2",
      alt: "Task demands and resources, psychological processes and human error.",
      url: "https://www.atlantis-press.com/article/25898693.pdf#page=2",
      src: "/images/paper-figures/25898693.webp",
    },
  };
  const box = one("#teaser"),
    photo = one("img", box),
    label = one(".caption span", box),
    subject = one(".subject", box);
  let open = null,
    delay;
  function close() {
    clearTimeout(delay);
    if (open) open.btn.setAttribute("aria-expanded", "false");
    open = null;
    box.hidden = true;
  }
  function later() {
    if (open?.pinned) return;
    clearTimeout(delay);
    delay = setTimeout(close, 180);
  }
  function place() {
    if (!open) return;
    const r = open.link.getBoundingClientRect(),
      edge = open.btn.getBoundingClientRect().left;
    box.style.width = edge > 295 ? Math.min(edge - 36, 306) + "px" : "";
    const w = box.offsetWidth,
      h = box.offsetHeight;
    let left = edge - w - 12,
      top = r.top;
    if (left < 10) {
      left = Math.min(innerWidth - w - 12, Math.max(12, r.right - w));
      top = r.bottom + h + 16 < innerHeight ? r.bottom + 8 : r.top - h - 8;
    }
    box.style.left = left + "px";
    box.style.top = Math.max(8, Math.min(innerHeight - h - 8, top)) + "px";
  }
  all(".sw-pub-title").forEach((link) => {
    const fig = figures[link.getAttribute("href")];
    if (!fig) return;
    let btn = document.createElement("button");
    btn.className = "peek";
    btn.type = "button";
    btn.setAttribute("aria-expanded", "false");
    btn.setAttribute("aria-controls", "teaser");
    btn.setAttribute("aria-label", "Preview " + link.textContent);
    btn.innerHTML =
      '<svg viewBox="0 0 24 20" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="1" y="1" width="22" height="18" rx="2"/><circle cx="7" cy="6" r="1.6"/><path d="M2 16l6-6 4 4 5-7 6 8"/></svg>';
    one(".sw-pub-no", link.parentNode).append(btn);
    function show() {
      clearTimeout(delay);
      if (open?.link === link) return;
      close();
      open = { link, btn };
      btn.setAttribute("aria-expanded", "true");
      label.textContent = fig.caption;
      subject.textContent = link.textContent;
      photo.alt = fig.alt;
      photo.src = fig.src;
      photo.parentNode.href = fig.url;
      box.hidden = false;
      place();
    }
    for (let e of [btn, link]) {
      e.onpointerenter = (v) => {
        if (v.pointerType === "mouse") show();
      };
      e.onpointerleave = later;
    }
    link.onfocus = () => {
      if (link.matches(":focus-visible")) show();
    };
    link.onblur = later;
    btn.onclick = () => {
      if (open?.btn === btn && open.pinned) close();
      else {
        show();
        open.pinned = true;
      }
    };
    btn.onblur = () => {
      if (!open?.pinned) later();
    };
  });
  box.onpointerenter = () => clearTimeout(delay);
  box.onpointerleave = () => {
    if (!open?.pinned) later();
  };
  box.onfocusin = () => clearTimeout(delay);
  one("button", box).onclick = () => {
    const b = open?.btn;
    close();
    b?.focus({ preventScroll: true });
  };
  document.addEventListener("pointerdown", (e) => {
    if (!box.contains(e.target) && !e.target.closest(".peek")) close();
  });
  document.addEventListener("focusin", (e) => {
    if (
      open &&
      !box.contains(e.target) &&
      e.target !== open.link &&
      e.target !== open.btn
    )
      close();
  });
  addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      close();
    }
  });
  addEventListener(
    "scroll",
    () => {
      if (open) {
        let r = open.link.getBoundingClientRect();
        if (r.bottom < 0 || r.top > innerHeight) close();
        else place();
      }
    },
    { passive: true },
  );
  addEventListener("resize", place);
  addEventListener("hashchange", () => {
    close();
  });
})();
