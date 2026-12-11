/*
 * Windype site interactions — a port of BNYPay.Web/wwwroot/js/site.js.
 * Each component is optional and only runs when its markup is present. Content stays usable without JavaScript.
 *
 * The original script ran once per full page load. Here the app uses client-side navigation, so:
 *  - initGlobal() runs once for the persistent shell (theme switch, header, navigation, scroll progress, footer);
 *  - initPage() runs for every page (it is re-run after each navigation) and its listeners, observers,
 *    timers and animation frames are all released when the page goes away (Scope.dispose()).
 */

declare global {
  interface Window {
    __bnypayReady?: boolean;
  }
}

// Tells the head script's fallback timer that the enhancement script has loaded.
if (typeof window !== "undefined") window.__bnypayReady = true;

type El = HTMLElement;

function $<T extends Element = El>(selector: string, scope?: ParentNode | null): T | null {
  return (scope || document).querySelector<T>(selector);
}
function $$<T extends Element = El>(selector: string, scope?: ParentNode | null): T[] {
  return Array.prototype.slice.call((scope || document).querySelectorAll<T>(selector));
}

/** Tracks everything a component sets up so it can be torn down again. */
export class Scope {
  private ctrl = new AbortController();
  private cleanups: (() => void)[] = [];
  get signal() {
    return this.ctrl.signal;
  }
  on<K extends keyof WindowEventMap>(target: Window, type: K, fn: (e: WindowEventMap[K]) => void, opts?: AddEventListenerOptions): void;
  on<K extends keyof DocumentEventMap>(target: Document, type: K, fn: (e: DocumentEventMap[K]) => void, opts?: AddEventListenerOptions): void;
  on<E extends Event>(target: EventTarget, type: string, fn: (e: E) => void, opts?: AddEventListenerOptions): void;
  on(target: EventTarget, type: string, fn: (e: Event) => void, opts?: AddEventListenerOptions) {
    target.addEventListener(type, fn, { ...opts, signal: this.ctrl.signal });
  }
  add(fn: () => void) {
    this.cleanups.push(fn);
  }
  observe<T extends { disconnect(): void }>(obs: T): T {
    this.cleanups.push(() => obs.disconnect());
    return obs;
  }
  timeout(fn: () => void, ms: number) {
    const id = window.setTimeout(fn, ms);
    this.cleanups.push(() => window.clearTimeout(id));
    return id;
  }
  get disposed() {
    return this.ctrl.signal.aborted;
  }
  dispose() {
    this.ctrl.abort();
    this.cleanups.splice(0).forEach((fn) => {
      try {
        fn();
      } catch {
        /* ignore */
      }
    });
  }
}

const mq = (q: string) => window.matchMedia(q);
type LegacyMediaQueryList = {
  addEventListener?: MediaQueryList["addEventListener"];
  addListener?: (fn: (e: MediaQueryListEvent) => void) => void;
  removeListener?: (fn: (e: MediaQueryListEvent) => void) => void;
};
function onMediaChange(scope: Scope, list: MediaQueryList, fn: (e: MediaQueryListEvent) => void) {
  const legacy = list as LegacyMediaQueryList;
  if (typeof legacy.addEventListener === "function") scope.on(list, "change", fn);
  else if (legacy.addListener) {
    legacy.addListener(fn);
    scope.add(() => legacy.removeListener?.(fn));
  }
}

/* ------------------------------------------------------------------ Header */
function initHeader(scope: Scope) {
  const header = $("[data-header]");
  if (!header) return;
  let ticking = false;
  function update() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    header!.classList.toggle("is-scrolled", window.scrollY > 4);
    // Drives the reading-progress line along the bottom of the header.
    header!.style.setProperty("--scroll", max > 0 ? Math.min(1, window.scrollY / max).toFixed(4) : "0");
    ticking = false;
  }
  scope.on(window, "scroll", () => {
    if (!ticking) {
      window.requestAnimationFrame(update);
      ticking = true;
    }
  }, { passive: true });
  update();
  return update;
}

/* -------------------------------------------------------------- Navigation */
function initNav(scope: Scope) {
  const desktopNav = mq("(min-width: 1080px)");
  const header = $("[data-header]");
  const nav = $("[data-nav]");
  const toggle = $<HTMLButtonElement>("[data-nav-toggle]");
  if (!nav) return null;

  const triggers = $$<HTMLButtonElement>("[data-menu-trigger]", nav);
  let hoverTimer = 0;

  const panelFor = (trigger: Element) => document.getElementById(trigger.getAttribute("aria-controls") || "");

  function setMenu(trigger: Element, open: boolean) {
    const panel = panelFor(trigger);
    if (!panel) return;
    trigger.setAttribute("aria-expanded", String(open));
    panel.classList.toggle("is-open", open);
  }

  function closeAllMenus(except?: Element) {
    triggers.forEach((t) => {
      if (t !== except) setMenu(t, false);
    });
  }

  triggers.forEach((trigger) => {
    const item = trigger.closest<HTMLElement>(".nav-item")!;
    const panel = panelFor(trigger);

    scope.on(trigger, "click", () => {
      const open = trigger.getAttribute("aria-expanded") !== "true";
      if (desktopNav.matches) closeAllMenus(trigger);
      setMenu(trigger, open);
    });

    // Hover opens menus on desktop pointer devices; click and keyboard always work.
    scope.on(item, "mouseenter", () => {
      if (!desktopNav.matches || !mq("(hover: hover)").matches) return;
      window.clearTimeout(hoverTimer);
      closeAllMenus(trigger);
      setMenu(trigger, true);
    });
    scope.on(item, "mouseleave", () => {
      if (!desktopNav.matches || !mq("(hover: hover)").matches) return;
      hoverTimer = window.setTimeout(() => setMenu(trigger, false), 180);
    });

    // Close a desktop menu when keyboard focus leaves it.
    scope.on(item, "focusout", (e: FocusEvent) => {
      if (desktopNav.matches && !item.contains(e.relatedTarget as Node | null)) setMenu(trigger, false);
    });

    // Down arrow from the trigger moves into the menu.
    scope.on(trigger, "keydown", (e: KeyboardEvent) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setMenu(trigger, true);
        const first = panel && panel.querySelector<HTMLElement>("a");
        if (first) first.focus();
      }
    });
  });
  scope.add(() => window.clearTimeout(hoverTimer));

  function positionMobileNav() {
    if (!header) return;
    const bottom = Math.max(0, header.getBoundingClientRect().bottom);
    nav!.style.setProperty("--nav-top", bottom + "px");
  }

  function setMobileNav(open: boolean, returnFocus: boolean) {
    if (!toggle) return;
    toggle.setAttribute("aria-expanded", String(open));
    const label = toggle.querySelector(".sr-only");
    if (label) label.textContent = open ? "Close menu" : "Open menu";
    if (open) positionMobileNav();
    nav!.classList.toggle("is-open", open);
    document.body.classList.toggle("nav-open", open);
    // Keep keyboard and screen-reader focus inside the open menu.
    $$("#main, .site-footer, .preview-banner").forEach((el) => {
      if (open) el.setAttribute("inert", "");
      else el.removeAttribute("inert");
    });
    if (!open) {
      closeAllMenus();
      if (returnFocus) toggle.focus();
    }
  }

  if (toggle) {
    scope.on(toggle, "click", () => setMobileNav(toggle.getAttribute("aria-expanded") !== "true", false));
  }

  scope.on(document, "keydown", (e) => {
    if (e.key !== "Escape") return;
    const openTrigger = triggers.filter((t) => t.getAttribute("aria-expanded") === "true")[0];
    if (desktopNav.matches && openTrigger) {
      setMenu(openTrigger, false);
      openTrigger.focus();
    } else if (toggle && toggle.getAttribute("aria-expanded") === "true") {
      setMobileNav(false, true);
    }
  });

  scope.on(document, "click", (e) => {
    if (desktopNav.matches && !nav.contains(e.target as Node)) closeAllMenus();
  });

  // Following a link closes the mobile menu.
  scope.on(nav, "click", (e: MouseEvent) => {
    const link = (e.target as Element).closest("a");
    if (link && !desktopNav.matches) setMobileNav(false, false);
  });

  // Reset state when crossing the desktop/mobile breakpoint.
  onMediaChange(scope, desktopNav, () => {
    setMobileNav(false, false);
    closeAllMenus();
  });

  return {
    /** Called after each client-side navigation: a new page loaded, so no menu stays open. */
    reset() {
      if (toggle && toggle.getAttribute("aria-expanded") === "true") setMobileNav(false, false);
      closeAllMenus();
    },
  };
}

/* ------------------------------------------------- Sliding nav indicator */
// A pill behind the top-level links that glides to whichever link is hovered or focused,
// and rests on the current section's link otherwise. Desktop only.
function initNavIndicator(scope: Scope) {
  const desktopNav = mq("(min-width: 1080px)");
  const nav = $("[data-nav]");
  const indicator = $("[data-nav-indicator]");
  const list = nav && $(".nav-list", nav);
  if (!nav || !indicator || !list) return null;

  function moveTo(link: Element | null, instant?: boolean) {
    if (!link || !desktopNav.matches) {
      indicator!.classList.remove("is-visible");
      return;
    }
    const navBox = nav!.getBoundingClientRect();
    const box = link.getBoundingClientRect();
    if (instant) indicator!.classList.add("no-anim");
    indicator!.style.width = box.width + "px";
    indicator!.style.height = box.height + "px";
    indicator!.style.transform = "translate(" + (box.left - navBox.left) + "px, " + (box.top - navBox.top) + "px)";
    indicator!.classList.add("is-visible");
    if (instant) {
      indicator!.getBoundingClientRect(); // apply the jump before re-enabling the glide
      indicator!.classList.remove("no-anim");
    }
  }

  function rest(instant?: boolean) {
    moveTo($(".nav-item.is-active > .nav-link", list), instant);
  }

  scope.on(list, "mouseover", (e: MouseEvent) => {
    const link = (e.target as Element).closest(".nav-link");
    if (link) moveTo(link, !indicator.classList.contains("is-visible"));
  });
  scope.on(list, "mouseleave", () => {
    // Stay on a trigger whose menu is still open.
    const open = $('.nav-trigger[aria-expanded="true"]', list);
    if (open) moveTo(open);
    else rest();
  });
  scope.on(list, "focusin", (e: FocusEvent) => {
    const link = (e.target as Element).closest(".nav-link");
    if (link) moveTo(link, !indicator.classList.contains("is-visible"));
  });
  scope.on(list, "focusout", (e: FocusEvent) => {
    if (!list.contains(e.relatedTarget as Node | null)) rest();
  });

  let resizeTimer = 0;
  scope.on(window, "resize", () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => rest(true), 120);
  });
  scope.add(() => window.clearTimeout(resizeTimer));
  // Wait for fonts so the first measurement uses the final link widths.
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => !scope.disposed && rest(true));
  rest(true);
  return { rest };
}

/* ------------------------------------------------------------ Theme switch */
function initThemeToggle(scope: Scope) {
  const reduceMotion = mq("(prefers-reduced-motion: reduce)");
  const root = document.documentElement;
  const toggle = $<HTMLButtonElement>("[data-theme-toggle]");
  const meta = $('meta[name="theme-color"]');
  const storageKey = "bnypay:theme";
  const systemDark = mq("(prefers-color-scheme: dark)");

  const current = () => (root.getAttribute("data-theme") === "dark" ? "dark" : "light");

  function sync() {
    const dark = current() === "dark";
    if (toggle) {
      toggle.setAttribute("aria-checked", String(dark));
      toggle.title = dark ? "Switch to light mode" : "Switch to dark mode";
    }
    if (meta) meta.setAttribute("content", dark ? "#070D1F" : "#0B1530");
  }

  function setTheme(theme: string) {
    root.setAttribute("data-theme", theme);
    sync();
  }

  // Reveal the new theme as a circle growing out of the switch, where supported.
  function switchTo(theme: string) {
    const doc = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } };
    if (!doc.startViewTransition || reduceMotion.matches || !toggle) {
      setTheme(theme);
      return;
    }
    const box = toggle.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.top + box.height / 2;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    const transition = doc.startViewTransition(() => setTheme(theme));
    transition.ready
      .then(() => {
        root.animate(
          { clipPath: ["circle(0px at " + x + "px " + y + "px)", "circle(" + radius + "px at " + x + "px " + y + "px)"] },
          { duration: 650, easing: "cubic-bezier(.2, .7, .2, 1)", pseudoElement: "::view-transition-new(root)" },
        );
      })
      .catch(() => {
        /* transition skipped; theme is already applied */
      });
  }

  if (toggle) {
    scope.on(toggle, "click", () => {
      const next = current() === "dark" ? "light" : "dark";
      try {
        window.localStorage.setItem(storageKey, next);
      } catch {
        /* storage unavailable */
      }
      switchTo(next);
    });
  }

  // Follow the device setting until the visitor makes their own choice.
  onMediaChange(scope, systemDark, (e) => {
    let saved: string | null = null;
    try {
      saved = window.localStorage.getItem(storageKey);
    } catch {
      /* storage unavailable */
    }
    if (saved !== "dark" && saved !== "light") setTheme(e.matches ? "dark" : "light");
  });

  sync();
}

/* --------------------------------------------------------------- Accordion */
function initAccordions(scope: Scope) {
  $$("[data-accordion]").forEach((group) => {
    $$("[data-accordion-trigger]", group).forEach((btn) => {
      const panel = document.getElementById(btn.getAttribute("aria-controls") || "");
      if (!panel) return;
      // Panels are visible in the HTML (for no-JS users); collapse the closed ones now.
      if (btn.getAttribute("aria-expanded") !== "true") panel.hidden = true;
      scope.on(btn, "click", () => {
        const open = btn.getAttribute("aria-expanded") === "true";
        btn.setAttribute("aria-expanded", String(!open));
        panel.hidden = open;
      });
    });
  });
}

/* ---------------------------------------------------------------- Carousel */
function initCarousels(scope: Scope) {
  const reduceMotion = mq("(prefers-reduced-motion: reduce)");
  $$("[data-carousel]").forEach((root) => {
    const viewport = $("[data-carousel-viewport]", root);
    const prev = $<HTMLButtonElement>("[data-carousel-prev]", root);
    const next = $<HTMLButtonElement>("[data-carousel-next]", root);
    const dotsWrap = $("[data-carousel-dots]", root);
    const status = $("[data-carousel-status]", root);
    if (!viewport) return;
    const slides = $$("[data-carousel-slide]", viewport);
    if (!slides.length) return;
    let dots: HTMLButtonElement[] = [];

    const behavior = (): ScrollBehavior => (reduceMotion.matches ? "auto" : "smooth");

    function slideStep() {
      const a = slides[0].getBoundingClientRect();
      const b = slides[1] ? slides[1].getBoundingClientRect() : null;
      return b ? b.left - a.left : a.width;
    }
    const visibleCount = () => Math.max(1, Math.round(viewport.clientWidth / slideStep()));
    const currentIndex = () => Math.round(viewport.scrollLeft / slideStep());
    const maxIndex = () => Math.max(0, slides.length - visibleCount());

    function goTo(index: number) {
      const i = Math.max(0, Math.min(index, maxIndex()));
      viewport!.scrollTo({ left: i * slideStep(), behavior: behavior() });
    }

    function buildDots() {
      if (!dotsWrap) return;
      dotsWrap.innerHTML = "";
      dots = [];
      for (let i = 0; i <= maxIndex(); i++) {
        const li = document.createElement("li");
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "carousel__dot";
        btn.setAttribute("aria-label", "Go to slide " + (i + 1));
        btn.addEventListener("click", () => goTo(i));
        li.appendChild(btn);
        dotsWrap.appendChild(li);
        dots.push(btn);
      }
    }

    function update() {
      let i = Math.min(currentIndex(), maxIndex());
      const atEnd = viewport!.scrollLeft + viewport!.clientWidth >= viewport!.scrollWidth - 2;
      if (prev) prev.disabled = viewport!.scrollLeft <= 2;
      if (next) next.disabled = atEnd;
      if (atEnd) i = maxIndex();
      dots.forEach((d, n) => {
        if (n === i) d.setAttribute("aria-current", "true");
        else d.removeAttribute("aria-current");
      });
      if (status) {
        const last = Math.min(slides.length, i + visibleCount());
        status.textContent =
          last > i + 1 ? "Showing " + (i + 1) + "–" + last + " of " + slides.length : "Showing " + (i + 1) + " of " + slides.length;
      }
    }

    if (prev) scope.on(prev, "click", () => goTo(currentIndex() - 1));
    if (next) scope.on(next, "click", () => goTo(currentIndex() + 1));

    scope.on(viewport, "keydown", (e: KeyboardEvent) => {
      if (e.target !== viewport) return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        goTo(currentIndex() + 1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goTo(currentIndex() - 1);
      } else if (e.key === "Home") {
        e.preventDefault();
        goTo(0);
      } else if (e.key === "End") {
        e.preventDefault();
        goTo(maxIndex());
      }
    });

    let scrollTick = false;
    scope.on(viewport, "scroll", () => {
      if (scrollTick) return;
      scrollTick = true;
      window.requestAnimationFrame(() => {
        update();
        scrollTick = false;
      });
    }, { passive: true });

    let resizeTimer = 0;
    scope.on(window, "resize", () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        buildDots();
        update();
      }, 150);
    });
    scope.add(() => window.clearTimeout(resizeTimer));

    buildDots();
    update();
  });
}

/* ----------------------------------------------------------- Scroll reveal */
// Besides elements marked data-reveal in the markup, common building blocks below the fold are
// tagged automatically so every page loads in progressively as the visitor scrolls. Cards show
// a brief skeleton shimmer before their content appears. Elements already on screen at load
// are left alone so nothing flashes.
const AUTO_REVEAL = [
  "main .section-head > *", "main .grid > *", "main .split > *", "main .card", "main .notice",
  "main .checklist > li", "main .feature-list > li", "main .timeline__item", "main .info-row",
  "main .faq__item", "main .kv", "main .stack > *", "main .with-toc > *", "main table",
  "main section > .container > h2", "main section > .container > .lead", "main section > .container > p",
].join(",");
const SKELETON = ".card, .trust-item";

function autoTagReveal() {
  const fold = window.innerHeight || document.documentElement.clientHeight;
  const counters: { parent: Element; n: number }[] = [];
  $$(AUTO_REVEAL).forEach((el) => {
    if (el.hasAttribute("data-reveal") || el.closest("[data-reveal], .hero, .page-hero, .carousel, [hidden]")) return;
    if (el.querySelector("[data-reveal]") || !el.offsetParent) return;
    if (el.getBoundingClientRect().top < fold) return;

    const parent = el.parentElement!;
    let entry = counters.filter((c) => c.parent === parent)[0];
    if (!entry) {
      entry = { parent, n: 0 };
      counters.push(entry);
    }

    let variant = "";
    if (parent.classList.contains("split") || parent.classList.contains("with-toc")) {
      variant = entry.n % 2 === 0 ? "left" : "right";
    } else if (el.matches(".section-head > *, h2, .lead, p, .footer-bottom")) {
      variant = "soft";
    }
    el.setAttribute("data-reveal", variant);
    if (!el.style.getPropertyValue("--d")) el.style.setProperty("--d", String(entry.n % 6));
    entry.n++;
  });
}

function addSkeleton(el: El) {
  if (!el.matches(SKELETON) || el.querySelector(":scope > .skel")) return;
  const skel = document.createElement("span");
  skel.className = "skel";
  skel.setAttribute("aria-hidden", "true");
  skel.innerHTML = '<i class="skel__icon"></i><i class="skel__title"></i><i></i><i class="skel__short"></i>';
  el.appendChild(skel);
}

function reveal(el: El) {
  el.classList.add("is-visible", "is-revealing");
  const done = (e?: AnimationEvent) => {
    if (e && e.target !== el) return;
    el.classList.remove("is-revealing");
    el.removeEventListener("animationend", done);
  };
  el.addEventListener("animationend", done);
  const skel = el.querySelector<HTMLElement>(":scope > .skel");
  if (skel) {
    skel.addEventListener("animationend", (e) => {
      if (e.animationName === "skel-out") skel.remove();
    });
  }
}

function initReveal(scope: Scope) {
  const reduceMotion = mq("(prefers-reduced-motion: reduce)");
  if (!("IntersectionObserver" in window) || reduceMotion.matches) {
    $$("[data-reveal]").forEach((el) => el.classList.add("is-visible"));
    return;
  }
  autoTagReveal();
  const items = $$("[data-reveal]").filter((el) => !el.classList.contains("is-visible"));
  if (!items.length) return;
  items.forEach(addSkeleton);
  const observer = scope.observe(
    new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            reveal(entry.target as El);
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.12 },
    ),
  );
  items.forEach((el) => observer.observe(el));
}

/* -------------------------------------------------------- Scroll progress */
function initScrollProgress(scope: Scope) {
  const bar = document.createElement("div");
  bar.className = "scroll-progress";
  bar.setAttribute("aria-hidden", "true");
  document.body.appendChild(bar);
  scope.add(() => bar.remove());
  let frame = 0;
  const update = () => {
    frame = 0;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = "scaleX(" + (max > 0 ? Math.min(window.scrollY / max, 1) : 0) + ")";
  };
  scope.on(window, "scroll", () => {
    if (!frame) frame = window.requestAnimationFrame(update);
  }, { passive: true });
  scope.on(window, "resize", update);
  update();
  return update;
}

/* ------------------------------------------------- Spotlight & tilt cards */
// Cards marked data-spotlight get a glow that follows the pointer (--mx/--my) and tilt
// gently toward it (--rx/--ry). Mouse/trackpad only; skipped when motion is reduced.
function initSpotlightCards(scope: Scope) {
  const reduceMotion = mq("(prefers-reduced-motion: reduce)");
  const cards = $$("[data-spotlight], .is-inner .card, .is-inner .kv, .is-inner .officer");
  if (!cards.length || !mq("(hover: hover) and (pointer: fine)").matches) return;
  const maxTilt = 5;

  cards.forEach((card) => {
    let frame = 0;
    scope.on(card, "pointermove", (e: PointerEvent) => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const box = card.getBoundingClientRect();
        const x = (e.clientX - box.left) / box.width;
        const y = (e.clientY - box.top) / box.height;
        card.style.setProperty("--mx", (x * 100).toFixed(1) + "%");
        card.style.setProperty("--my", (y * 100).toFixed(1) + "%");
        if (!reduceMotion.matches) {
          card.style.setProperty("--rx", ((0.5 - y) * maxTilt).toFixed(2) + "deg");
          card.style.setProperty("--ry", ((x - 0.5) * maxTilt).toFixed(2) + "deg");
        }
      });
    });
    scope.on(card, "pointerleave", () => {
      if (frame) {
        window.cancelAnimationFrame(frame);
        frame = 0;
      }
      card.style.setProperty("--rx", "0deg");
      card.style.setProperty("--ry", "0deg");
    });
    scope.add(() => frame && window.cancelAnimationFrame(frame));
  });
}

/* ------------------------------------------- "Before you apply" self-check */
function initSelfCheck(scope: Scope) {
  $$("[data-selfcheck]").forEach((root) => {
    const key = "bnypay:selfcheck:" + (root.getAttribute("data-selfcheck") || "default");
    const boxes = $$<HTMLInputElement>('input[type="checkbox"]', root);
    const fill = $("[data-progress-fill]", root);
    const label = $("[data-progress-label]", root);
    const reset = $("[data-selfcheck-reset]", root);
    let saved: Record<string, number> = {};

    try {
      saved = JSON.parse(window.localStorage.getItem(key) || "{}") || {};
    } catch {
      saved = {};
    }
    boxes.forEach((b) => {
      if (saved[b.id]) b.checked = true;
    });

    function update() {
      const done = boxes.filter((b) => b.checked).length;
      const pct = boxes.length ? Math.round((done / boxes.length) * 100) : 0;
      if (fill) fill.style.width = pct + "%";
      if (label) label.textContent = done + " of " + boxes.length + " ready";
      const state: Record<string, number> = {};
      boxes.forEach((b) => {
        if (b.checked) state[b.id] = 1;
      });
      try {
        window.localStorage.setItem(key, JSON.stringify(state));
      } catch {
        /* storage unavailable */
      }
    }

    boxes.forEach((b) => scope.on(b, "change", update));
    if (reset) {
      reset.hidden = false;
      scope.on(reset, "click", () => {
        boxes.forEach((b) => {
          b.checked = false;
        });
        update();
      });
    }
    update();
  });
}

/* ------------------------------------------------------ Beam wordmark footer */
// A diagonal shaft of light drifts across the footer and leans toward the pointer; a soft glow
// follows the pointer and lights the wordmark letters it passes. The wordmark is fitted to the
// container width and every letter is told where it sits so its slice of the beam lines up
// with the backdrop. Columns and letters rise in the first time the footer is seen.
function initBeamFooter(scope: Scope) {
  const reduceMotion = mq("(prefers-reduced-motion: reduce)");
  const root = $("[data-beam-footer]");
  if (!root) return null;
  const inner = $("[data-bwf-word-in]", root);
  const clamp = (v: number, lo: number, hi: number) => (v < lo ? lo : v > hi ? hi : v);
  const approach = (from: number, to: number, k: number, dt: number) => to + (from - to) * Math.pow(1 - k, clamp(dt, 0, 0.1) * 60);
  const drift = (t: number) => 58 + 9 * (0.7 * Math.sin(t * 0.21) + 0.3 * Math.sin(t * 0.077 + 1.3));

  // Back to top: smooth scroll, then move focus to the main content.
  const topBtn = $("[data-back-to-top]", root);
  if (topBtn) {
    scope.on(topBtn, "click", (e: MouseEvent) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: reduceMotion.matches ? "auto" : "smooth" });
      const main = document.getElementById("main");
      if (main) main.focus({ preventScroll: true });
    });
  }

  // Stagger the reveal delays in reading order.
  let d = 0;
  $$(".bwf-fade, .bwf-label", root).forEach((el) => {
    d += 45;
    el.style.setProperty("--bwf-d", Math.min(d, 900) + "ms");
  });

  // Fit the wordmark to the container and align each letter's background to the section.
  function baseline(family: string, weight: string) {
    try {
      const ctx = document.createElement("canvas").getContext("2d")!;
      ctx.font = weight + " 100px " + family;
      const m = ctx.measureText((inner!.textContent || "").trim());
      const a = m.fontBoundingBoxAscent,
        ds = m.fontBoundingBoxDescent;
      if (!(a > 0) || !(ds >= 0)) return 0.8;
      return clamp(((100 - a - ds) / 2 + a) / 100, 0.5, 1.2);
    } catch {
      return 0.8;
    }
  }
  // Blank space (px at 100px) left of the first glyph's ink and right of the last glyph's ink,
  // including the trailing letter-spacing that the layout box carries.
  function sideBearings(family: string, weight: string) {
    try {
      const ctx = document.createElement("canvas").getContext("2d")!;
      ctx.font = weight + " 100px " + family;
      const text = (inner!.textContent || "").trim();
      const first = ctx.measureText(text.charAt(0));
      const lastCh = text.charAt(text.length - 1);
      const last = ctx.measureText(lastCh);
      const spacing = parseFloat(getComputedStyle(inner!).letterSpacing) || 0; // px at the current size
      const fsNow = parseFloat(getComputedStyle(inner!).fontSize) || 100;
      const left = -first.actualBoundingBoxLeft;
      const right = last.width - last.actualBoundingBoxRight + (spacing * 100) / fsNow;
      return { left: isFinite(left) ? Math.max(0, left) : 0, right: isFinite(right) ? Math.max(0, right) : 0 };
    } catch {
      return { left: 0, right: 0 };
    }
  }
  function place() {
    const r = root!.getBoundingClientRect();
    root!.style.setProperty("--bwf-rw", r.width + "px");
    root!.style.setProperty("--bwf-rh", r.height + "px");
    let top = 0;
    if (!inner) return;
    $$(".bwf-l", inner).forEach((s, i) => {
      // offsetLeft/Top ignore the reveal translate, so the beam is aligned while letters rise.
      let x = 0,
        y = 0;
      let el: HTMLElement | null = s;
      while (el && el !== root) {
        x += el.offsetLeft;
        y += el.offsetTop;
        el = el.offsetParent as HTMLElement | null;
      }
      s.style.setProperty("--bwf-x", x + "px");
      s.style.setProperty("--bwf-y", y + "px");
      if (i === 0) top = y;
    });
    const fs = parseFloat(getComputedStyle(inner).fontSize) || 0;
    root!.style.setProperty("--bwf-top", top + "px");
    root!.style.setProperty("--bwf-bot", top + fs * 0.92 + "px");
  }
  function fit() {
    if (!inner) return;
    const box = inner.parentElement!;
    const cs = getComputedStyle(box);
    const target = box.clientWidth - (parseFloat(cs.paddingLeft) || 0) - (parseFloat(cs.paddingRight) || 0);
    inner.style.fontSize = "100px";
    const measured = inner.offsetWidth;
    inner.style.fontSize = "";
    if (measured > 0 && target > 0) {
      const ics = getComputedStyle(inner);
      // Fit the ink, not the layout box: trim the first letter's left side-bearing and the
      // last letter's right one so the wordmark lines up with the columns above it.
      const bear = sideBearings(ics.fontFamily, ics.fontWeight);
      let ink = measured - bear.left - bear.right;
      if (!(ink > measured * 0.6)) {
        ink = measured;
        bear.left = 0;
      }
      // Fill the width, but never grow past --bwf-max; a capped wordmark is centred.
      const cap = parseFloat(getComputedStyle(root!).getPropertyValue("--bwf-max")) || Infinity;
      const fs = Math.min((100 * target) / ink, cap);
      const spare = Math.max(0, target - (ink * fs) / 100);
      root!.style.setProperty("--bwf-fs", fs.toFixed(2) + "px");
      root!.style.setProperty("--bwf-shift", (spare / 2 - (bear.left * fs) / 100).toFixed(2) + "px");
      root!.style.setProperty("--bwf-base", baseline(ics.fontFamily, ics.fontWeight).toFixed(3));
    }
    place();
  }
  let fitFrame = 0;
  const scheduleFit = () => {
    window.cancelAnimationFrame(fitFrame);
    fitFrame = window.requestAnimationFrame(fit);
  };
  scope.add(() => window.cancelAnimationFrame(fitFrame));
  fit();
  if ("ResizeObserver" in window) scope.observe(new ResizeObserver(scheduleFit)).observe(root);
  else scope.on(window, "resize", scheduleFit);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => !scope.disposed && scheduleFit());

  // Letters hop when clicked.
  if (inner) {
    scope.on(inner, "click", (e: MouseEvent) => {
      const l = (e.target as Element).closest<HTMLElement>(".bwf-l");
      if (!l || reduceMotion.matches) return;
      l.classList.remove("is-hop");
      void l.offsetWidth;
      l.classList.add("is-hop");
    });
    scope.on(inner, "animationend", (e: AnimationEvent) => (e.target as Element).classList.remove("is-hop"));
  }

  // Pointer state lives here and reaches the page only as CSS variables.
  let raf = 0,
    running = false,
    last = 0,
    t = 0,
    b = 58,
    px = 0,
    py = 0,
    g = 0;
  const ptr = { u: 0.5, x: 0, y: 0, inside: false };
  const setVars = (beam: number, x: number, y: number, glow: number) => {
    root!.style.setProperty("--bwf-b", beam.toFixed(2) + "%");
    root!.style.setProperty("--bwf-px", x.toFixed(1) + "px");
    root!.style.setProperty("--bwf-py", y.toFixed(1) + "px");
    root!.style.setProperty("--bwf-g", glow.toFixed(3));
  };
  const onPointer = (e: PointerEvent) => {
    const r = root!.getBoundingClientRect();
    ptr.x = e.clientX - r.left;
    ptr.y = e.clientY - r.top;
    ptr.u = r.width ? ptr.x / r.width : 0.5;
    ptr.inside = e.type !== "pointerleave" && e.pointerType !== "touch";
    if (!running) setVars(58, ptr.x, ptr.y, ptr.inside ? 1 : 0);
  };
  (["pointermove", "pointerenter", "pointerleave"] as const).forEach((type) => scope.on(root, type, onPointer));

  // The beam animates only while the footer is on screen and motion is allowed.
  function tick(now: number) {
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    t += dt;
    const idle = drift(t);
    const target = ptr.inside ? (30 + 52 * clamp(ptr.u, 0, 1)) * 0.75 + idle * 0.25 : idle;
    b = approach(b, target, 0.035, dt);
    px = approach(px, ptr.x, 0.16, dt);
    py = approach(py, ptr.y, 0.16, dt);
    g = approach(g, ptr.inside ? 1 : 0, 0.06, dt);
    setVars(b, px, py, g);
    raf = window.requestAnimationFrame(tick);
  }
  function start() {
    if (running || reduceMotion.matches) return;
    running = true;
    last = performance.now();
    t = last / 1000;
    raf = window.requestAnimationFrame(tick);
  }
  function stop() {
    running = false;
    window.cancelAnimationFrame(raf);
  }
  scope.add(stop);
  onMediaChange(scope, reduceMotion, () => {
    if (reduceMotion.matches) stop();
  });

  const api = { refit: scheduleFit };
  if (!("IntersectionObserver" in window)) {
    start();
    return api;
  }
  // Hide the columns and letters for the rise-in only if the footer starts off screen.
  if (!reduceMotion.matches && root.getBoundingClientRect().top > (window.innerHeight || 0)) {
    root.setAttribute("data-in", "false");
  }
  scope
    .observe(
      new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            root.setAttribute("data-in", "true");
            start();
          } else {
            stop();
          }
        },
        { threshold: 0.08 },
      ),
    )
    .observe(root);
  return api;
}

/* ------------------------------------------------ Pinboard onboarding journey */
// Draws a smooth dashed trail through the centres of the pinned cards (it runs behind them, so
// it shows in the gaps), sends a glowing dot along it, and pins the cards in one by one the
// first time the board scrolls into view. The trail is rebuilt whenever the layout changes.
function initJourney(scope: Scope) {
  const reduceMotion = mq("(prefers-reduced-motion: reduce)");
  const root = $("[data-journey]");
  if (!root) return;
  const svg = $<SVGSVGElement>("[data-journey-trail]", root);
  const line = $<SVGPathElement>(".journey__trail-line", root);
  const glow = $<SVGPathElement>(".journey__trail-glow", root);
  const dot = $<SVGCircleElement>(".journey__traveller", root);
  const items = $$(".journey__item", root);
  if (!svg || !line || items.length < 2) return;

  function offsetIn(el: HTMLElement) {
    let x = 0,
      y = 0;
    let n: HTMLElement | null = el;
    while (n && n !== root) {
      x += n.offsetLeft;
      y += n.offsetTop;
      n = n.offsetParent as HTMLElement | null;
    }
    return { x, y };
  }

  function build() {
    const w = root!.clientWidth,
      h = root!.clientHeight;
    svg!.setAttribute("viewBox", "0 0 " + w + " " + h);
    const boxes = items.map((li) => {
      const card = li.querySelector<HTMLElement>(".jcard") || li;
      const o = offsetIn(card);
      return { l: o.x, t: o.y, w: card.offsetWidth, h: card.offsetHeight, cx: o.x + card.offsetWidth / 2, cy: o.y + card.offsetHeight / 2 };
    });
    const f = (n: number) => n.toFixed(1);
    const pt = (x: number, y: number) => f(x) + " " + f(y);
    const inset = 14; // anchor a little inside the edge, since the cards are tilted

    // Start inside the first card (hidden behind it); between each pair of cards leave from the
    // facing side and swoop into the next card's facing side in an S-curve. The joins run
    // through the card centres, hidden behind the cards, so the traveller never jumps.
    const a = boxes[0];
    let d = "M" + pt(a.cx, a.cy);
    for (let i = 0; i < boxes.length - 1; i++) {
      const p = boxes[i],
        q = boxes[i + 1];
      const dir = q.cx >= p.cx ? 1 : -1;
      const gap = dir > 0 ? q.l - (p.l + p.w) : p.l - (q.l + q.w);
      let s, e, c1, c2;
      if (gap > 40) {
        // Side by side: horizontal S-curve across the gap.
        s = { x: dir > 0 ? p.l + p.w - inset : p.l + inset, y: p.cy + p.h * 0.16 };
        e = { x: dir > 0 ? q.l + inset : q.l + q.w - inset, y: q.cy - q.h * 0.16 };
        const reach = Math.max(60, (gap + inset * 2) * 0.75);
        c1 = { x: s.x + dir * reach, y: s.y };
        c2 = { x: e.x - dir * reach, y: e.y };
      } else {
        // Stacked: vertical S-curve from the bottom of one card into the top of the next.
        s = { x: p.cx, y: p.t + p.h - inset };
        e = { x: q.cx, y: q.t + inset };
        const drop = Math.max(40, (e.y - s.y) * 0.8);
        c1 = { x: s.x, y: s.y + drop };
        c2 = { x: e.x, y: e.y - drop };
      }
      d += " L" + pt(s.x, s.y) + " C" + pt(c1.x, c1.y) + " " + pt(c2.x, c2.y) + " " + pt(e.x, e.y) + " L" + pt(q.cx, q.cy);
    }
    line!.setAttribute("d", d);
    if (glow) glow.setAttribute("d", d);
  }

  let frame = 0;
  const schedule = () => {
    window.cancelAnimationFrame(frame);
    frame = window.requestAnimationFrame(build);
  };
  scope.add(() => window.cancelAnimationFrame(frame));
  build();
  if ("ResizeObserver" in window) scope.observe(new ResizeObserver(schedule)).observe(root);
  else scope.on(window, "resize", schedule);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => !scope.disposed && schedule());

  // The glowing traveller follows the trail (SVG motion, so it stays on the path at any size).
  function startTraveller() {
    if (!dot || reduceMotion.matches || dot.querySelector("animateMotion")) return;
    const ns = "http://www.w3.org/2000/svg";
    const motion = document.createElementNS(ns, "animateMotion") as SVGAnimateMotionElement;
    motion.setAttribute("dur", "11s");
    motion.setAttribute("repeatCount", "indefinite");
    motion.setAttribute("rotate", "auto");
    const mpath = document.createElementNS(ns, "mpath");
    mpath.setAttribute("href", "#journey-path");
    mpath.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", "#journey-path");
    motion.appendChild(mpath);
    dot.appendChild(motion);
    if (typeof motion.beginElement === "function") {
      try {
        motion.beginElement();
      } catch {
        /* ignore */
      }
    }
    root!.classList.add("is-traced");
  }

  // Entrance: only staged when the board starts below the fold.
  if (reduceMotion.matches || !("IntersectionObserver" in window)) {
    startTraveller();
    return;
  }
  if (root.getBoundingClientRect().top <= (window.innerHeight || 0) * 0.9) {
    startTraveller();
    return;
  }
  root.classList.add("is-armed");
  const io = scope.observe(
    new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        io.disconnect();
        root.classList.add("is-in");
        scope.timeout(() => {
          root.classList.remove("is-armed");
          startTraveller();
        }, 2300);
      },
      { threshold: 0.18 },
    ),
  );
  io.observe(root);
}

/* -------------------------------------------------------------- Home hero */
// Pointer spotlight and dashboard tilt (--mx/--my, --hx/--hy), scroll parallax (--hs), a
// "payment network" canvas whose packets travel between nodes, stats that count up, and
// magnetic call-to-action buttons. Everything is decorative and skipped with reduced motion.
function initHero(scope: Scope) {
  const reduceMotion = mq("(prefers-reduced-motion: reduce)");
  const hero = $("[data-hero]");
  if (!hero) return;
  const still = reduceMotion.matches;
  const finePointer = mq("(hover: hover) and (pointer: fine)").matches;
  let visible = true;
  const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
  const frames = new Set<number>();
  const raf = (fn: FrameRequestCallback) => {
    const id = window.requestAnimationFrame((now) => {
      frames.delete(id);
      fn(now);
    });
    frames.add(id);
    return id;
  };
  scope.add(() => frames.forEach((id) => window.cancelAnimationFrame(id)));

  // Count the dashboard stats up from zero (the final text is already in the markup).
  $$("[data-count]", hero).forEach((el, i) => {
    if (still) return;
    const target = parseFloat(el.getAttribute("data-count") || "") || 0;
    const prefix = el.getAttribute("data-prefix") || "";
    // Keep the final text on the element so a re-run (e.g. React Strict Mode) never counts to "0".
    if (el.dataset.final === undefined) el.dataset.final = el.textContent || "";
    const finalText = el.dataset.final;
    let start: number | null = null;
    const dur = 1600,
      delay = 700 + i * 120;
    el.textContent = prefix + "0";
    const step = (now: number) => {
      if (start === null) start = now + delay;
      const t = clamp01((now - start) / dur);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = t >= 1 ? finalText : prefix + Math.round(target * eased).toLocaleString("en-IN");
      if (t < 1) raf(step);
    };
    raf(step);
    scope.add(() => {
      el.textContent = finalText;
    });
  });

  // Scroll parallax while the hero is on screen.
  if (!still) {
    let scrollFrame = 0;
    const onScroll = () => {
      scrollFrame = 0;
      const r = hero.getBoundingClientRect();
      hero.style.setProperty("--hs", clamp01(-r.top / Math.max(1, r.height)).toFixed(3));
    };
    scope.on(window, "scroll", () => {
      if (!scrollFrame) scrollFrame = raf(onScroll);
    }, { passive: true });
    onScroll();
  }

  // Spotlight, tilt and magnetic buttons (mouse/trackpad only).
  if (finePointer && !still) {
    let tx = 0,
      ty = 0,
      cx = 0,
      cy = 0,
      tiltFrame = 0;
    const tilt = () => {
      cx += (tx - cx) * 0.12;
      cy += (ty - cy) * 0.12;
      hero.style.setProperty("--hx", cx.toFixed(3));
      hero.style.setProperty("--hy", cy.toFixed(3));
      tiltFrame = Math.abs(tx - cx) > 0.001 || Math.abs(ty - cy) > 0.001 ? raf(tilt) : 0;
    };
    scope.on(hero, "pointermove", (e: PointerEvent) => {
      const r = hero.getBoundingClientRect();
      hero.style.setProperty("--mx", (e.clientX - r.left).toFixed(0) + "px");
      hero.style.setProperty("--my", (e.clientY - r.top).toFixed(0) + "px");
      hero.style.setProperty("--hg", "1");
      tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
      if (!tiltFrame) tiltFrame = raf(tilt);
    });
    scope.on(hero, "pointerleave", () => {
      hero.style.setProperty("--hg", "0");
      tx = 0;
      ty = 0;
      if (!tiltFrame) tiltFrame = raf(tilt);
    });

    $$("[data-magnetic]", hero).forEach((btn) => {
      scope.on(btn, "pointermove", (e: PointerEvent) => {
        const r = btn.getBoundingClientRect();
        btn.style.setProperty("--bx", ((e.clientX - r.left - r.width / 2) * 0.18).toFixed(1) + "px");
        btn.style.setProperty("--by", ((e.clientY - r.top - r.height / 2) * 0.28).toFixed(1) + "px");
      });
      scope.on(btn, "pointerleave", () => {
        btn.style.setProperty("--bx", "0px");
        btn.style.setProperty("--by", "0px");
      });
    });
  }

  // Payment network: drifting nodes, faint links between neighbours, and glowing packets
  // that travel along a link and flash the node they arrive at.
  const canvas = $<HTMLCanvasElement>("[data-hero-net]", hero);
  if (!canvas || !canvas.getContext) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  type Node = { x: number; y: number; vx: number; vy: number; r: number; flash: number; c: string };
  type Packet = { a: Node; b: Node; t: number; speed: number; hops: number };
  let nodes: Node[] = [],
    packets: Packet[] = [],
    w = 0,
    h = 0,
    dpr = 1,
    loop = 0,
    lastSpawn = 0,
    linkDist = 150;
  const COLORS = ["127, 178, 255", "0, 211, 199", "169, 155, 255"];

  function resize() {
    const r = hero!.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = Math.max(1, r.width);
    h = Math.max(1, r.height);
    canvas!.width = Math.round(w * dpr);
    canvas!.height = Math.round(h * dpr);
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    linkDist = w < 640 ? 110 : 150;
    const count = Math.min(78, Math.round((w * h) / (w < 640 ? 14000 : 17000)));
    nodes = [];
    for (let i = 0; i < count; i++) {
      nodes.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        r: 1 + Math.random() * 1.6,
        flash: 0,
        c: COLORS[i % 3],
      });
    }
    packets = [];
    if (still) draw();
  }

  function neighbours(n: Node) {
    const out: Node[] = [];
    for (let i = 0; i < nodes.length; i++) {
      const m = nodes[i];
      if (m === n) continue;
      const dx = m.x - n.x,
        dy = m.y - n.y;
      if (dx * dx + dy * dy < linkDist * linkDist) out.push(m);
    }
    return out;
  }

  function spawn() {
    const from = nodes[(Math.random() * nodes.length) | 0];
    if (!from) return;
    const near = neighbours(from);
    if (!near.length) return;
    packets.push({ a: from, b: near[(Math.random() * near.length) | 0], t: 0, speed: 0.008 + Math.random() * 0.01, hops: 2 + ((Math.random() * 3) | 0) });
  }

  function draw() {
    const c = ctx!;
    c.clearRect(0, 0, w, h);
    // Links
    c.lineWidth = 1;
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dx = a.x - b.x,
          dy = a.y - b.y,
          d2 = dx * dx + dy * dy;
        if (d2 < linkDist * linkDist) {
          const alpha = (1 - Math.sqrt(d2) / linkDist) * 0.22;
          c.strokeStyle = "rgba(127, 178, 255," + alpha.toFixed(3) + ")";
          c.beginPath();
          c.moveTo(a.x, a.y);
          c.lineTo(b.x, b.y);
          c.stroke();
        }
      }
    }
    // Nodes
    for (let k = 0; k < nodes.length; k++) {
      const n = nodes[k];
      const glow = n.flash;
      c.fillStyle = "rgba(" + n.c + "," + (0.55 + glow * 0.45).toFixed(3) + ")";
      c.beginPath();
      c.arc(n.x, n.y, n.r + glow * 2.5, 0, Math.PI * 2);
      c.fill();
      if (glow > 0.02) {
        c.strokeStyle = "rgba(0, 211, 199," + (glow * 0.6).toFixed(3) + ")";
        c.beginPath();
        c.arc(n.x, n.y, n.r + 4 + (1 - glow) * 14, 0, Math.PI * 2);
        c.stroke();
      }
    }
    // Packets with a short comet tail
    for (let p = 0; p < packets.length; p++) {
      const pk = packets[p];
      const px = pk.a.x + (pk.b.x - pk.a.x) * pk.t,
        py = pk.a.y + (pk.b.y - pk.a.y) * pk.t;
      const tt = Math.max(0, pk.t - 0.18);
      const qx = pk.a.x + (pk.b.x - pk.a.x) * tt,
        qy = pk.a.y + (pk.b.y - pk.a.y) * tt;
      const grad = c.createLinearGradient(qx, qy, px, py);
      grad.addColorStop(0, "rgba(0, 211, 199, 0)");
      grad.addColorStop(1, "rgba(0, 211, 199, .9)");
      c.strokeStyle = grad;
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(qx, qy);
      c.lineTo(px, py);
      c.stroke();
      c.fillStyle = "#E6FFFC";
      c.shadowColor = "rgba(0, 211, 199, .95)";
      c.shadowBlur = 12;
      c.beginPath();
      c.arc(px, py, 2.2, 0, Math.PI * 2);
      c.fill();
      c.shadowBlur = 0;
    }
    c.lineWidth = 1;
  }

  function step(now: number) {
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      n.x += n.vx;
      n.y += n.vy;
      if (n.x < -20) n.x = w + 20;
      else if (n.x > w + 20) n.x = -20;
      if (n.y < -20) n.y = h + 20;
      else if (n.y > h + 20) n.y = -20;
      n.flash *= 0.94;
    }
    if (now - lastSpawn > 260 && packets.length < 14) {
      spawn();
      lastSpawn = now;
    }
    for (let p = packets.length - 1; p >= 0; p--) {
      const pk = packets[p];
      pk.t += pk.speed;
      if (pk.t >= 1) {
        pk.b.flash = 1;
        const next = pk.hops > 1 ? neighbours(pk.b) : [];
        if (next.length) {
          pk.a = pk.b;
          pk.b = next[(Math.random() * next.length) | 0];
          pk.t = 0;
          pk.hops--;
        } else packets.splice(p, 1);
      }
    }
    draw();
    loop = window.requestAnimationFrame(step);
  }

  function run() {
    if (still || loop || !visible || document.hidden || scope.disposed) return;
    loop = window.requestAnimationFrame(step);
  }
  function pause() {
    window.cancelAnimationFrame(loop);
    loop = 0;
  }
  scope.add(pause);

  resize();
  let resizeTimer = 0;
  scope.on(window, "resize", () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(resize, 150);
  });
  scope.add(() => window.clearTimeout(resizeTimer));
  if ("IntersectionObserver" in window) {
    scope
      .observe(
        new IntersectionObserver((entries) => {
          visible = entries[0].isIntersecting;
          if (visible) run();
          else pause();
        }),
      )
      .observe(hero);
  }
  scope.on(document, "visibilitychange", () => {
    if (document.hidden) pause();
    else run();
  });
  run();
}

/* ------------------------------------------------------- TOC scroll-spy */
// Highlights the "On this page" link for the section currently in view (.is-active), and
// slides a marker (--toc-y/--toc-h) to it.
function initTocSpy(scope: Scope) {
  $$(".toc").forEach((toc) => {
    const links = $$<HTMLAnchorElement>('a[href^="#"]', toc);
    const targets = links.map((a) => {
      try {
        return document.getElementById(decodeURIComponent((a.getAttribute("href") || "").slice(1)));
      } catch {
        return null;
      }
    });
    if (!links.length || !("IntersectionObserver" in window)) return;
    const visible: Record<number, boolean> = {};
    function setActive(i: number) {
      links.forEach((a, n) => a.classList.toggle("is-active", n === i));
      const a = links[i];
      if (!a) return;
      toc.style.setProperty("--toc-y", a.offsetTop + "px");
      toc.style.setProperty("--toc-h", a.offsetHeight + "px");
      toc.classList.add("has-active");
    }
    const headerH = parseInt(getComputedStyle(document.documentElement).getPropertyValue("--header-h"), 10) || 76;
    const io = scope.observe(
      new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            visible[targets.indexOf(e.target as HTMLElement)] = e.isIntersecting;
          });
          for (let i = 0; i < targets.length; i++) {
            if (visible[i]) {
              setActive(i);
              return;
            }
          }
        },
        { rootMargin: "-" + headerH + "px 0px -55% 0px" },
      ),
    );
    targets.forEach((t) => {
      if (t) io.observe(t);
    });
  });
}

/* ------------------------------------------------------------- Entry points */

export interface GlobalEnhancements {
  /** Re-syncs the persistent shell after a client-side navigation. */
  onNavigate(): void;
  dispose(): void;
}

/** The persistent shell: theme switch, header, navigation, scroll progress and footer. Runs once. */
export function initGlobal(): GlobalEnhancements {
  const scope = new Scope();
  initThemeToggle(scope);
  const updateHeader = initHeader(scope);
  const nav = initNav(scope);
  const indicator = initNavIndicator(scope);
  const updateProgress = initScrollProgress(scope);
  const footer = initBeamFooter(scope);
  return {
    onNavigate() {
      nav?.reset();
      // The header re-renders the active section on navigation; let it commit, then glide to it.
      window.requestAnimationFrame(() => {
        indicator?.rest();
        updateHeader?.();
        updateProgress?.();
        footer?.refit();
      });
    },
    dispose: () => scope.dispose(),
  };
}

/** Components that belong to the current page. Returns a cleanup for when the page is replaced. */
export function initPage(): () => void {
  const scope = new Scope();
  initAccordions(scope);
  initCarousels(scope);
  initReveal(scope);
  initSpotlightCards(scope);
  initSelfCheck(scope);
  initJourney(scope);
  initHero(scope);
  initTocSpy(scope);
  return () => scope.dispose();
}
