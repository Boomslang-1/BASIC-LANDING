/* ==========================================================================
   1. CONFIGURATION — edit this section only
   ========================================================================== */

const SITE = {
  brand: "ignis",
  handle: "@xyncma",
  bio: "Private channels, curated drops and hand-picked recommendations. Adults only.",
  monogram: "",                       // 1–2 letters; leave "" to generate from the brand name
  copyright: "",             // name shown in the footer; leave "" to reuse the brand
  showAgeBadge: true,                   // small "18+" pill in the header
  //disclosure: "Some links are affiliate links. I may earn a commission at no extra cost to you.",

  ageNotice: {
    enabled: true,
    remember: true,                     // remember confirmation in this browser (stores only a yes flag)
    title: "Adults only",
    text: "This website contains content intended for adults. Please confirm that you are 18 or older to continue.",
    confirmLabel: "I am 18 or older",
    exitLabel: "Leave site",
    exitUrl: "https://www.google.com"
  }
};

/*
  LINKS — one object per button, shown in order.
    title      (required) Button text.
    url        (required) Destination. Use a full address such as "https://t.me/yourchannel".
    description (optional) Small line under the title.
    icon       (optional) One of: telegram, lock, tag, gem, globe, link.
    featured   (optional) true = filled burgundy button. Best used on the first link only.
    affiliate  (optional) true = marks the link rel="sponsored" for search engines.
*/
const LINKS = [
  {
    title: "Join the private  Telegram Channel",
    description: "More spicy reels updated daily + fun offers and Private videos",
    url: "https://t.me/+HAQU_XesnA80NWE0",
    icon: "telegram",
    featured: true
  },
  //{
    //title: "Exclusive Content",
    //description: "Members-only posts and drops",
    //url: "https://example.com/exclusive",
    //icon: "lock"
  //},
  //{
    //title: "Recommended Offers",
   // description: "Hand-picked deals worth a look",
    //url: "https://example.com/offers",
    //icon: "tag",
    //affiliate: true
  //},
  //{
   // title: "Premium Collection",
    //description: "The full library in one place",
    //url: "https://example.com/premium",
    //icon: "gem"
  //},
  //{
    //title: "Other Platforms",
    //description: "Find me everywhere else",
    //url: "https://example.com/platforms",
    //icon: "globe"
 // }
];


/* ==========================================================================
   2. ICONS (inline SVG paths, 24×24 grid, drawn with currentColor)
   ========================================================================== */

const ICONS = {
  telegram: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
  lock:     '<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  tag:      '<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/>',
  gem:      '<path d="M6 3h12l4 6-10 13L2 9Z"/><path d="M11 3 8 9l4 13 4-13-3-6"/><path d="M2 9h20"/>',
  globe:    '<circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
  link:     '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
  external: '<path d="M7 17 17 7"/><path d="M7 7h10v10"/>'
};

function icon(name) {
  const paths = ICONS[name];
  if (!paths) return "";
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" ' +
         'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
         paths + "</svg>";
}


/* ==========================================================================
   3. RENDERING
   ========================================================================== */

const $ = (id) => document.getElementById(id);

/** Returns a URL object for safe protocols only, otherwise null. */
function parseUrl(raw) {
  try {
    const url = new URL(raw, window.location.href);
    return ["http:", "https:", "mailto:", "tel:"].includes(url.protocol) ? url : null;
  } catch (err) {
    return null;
  }
}

function createLink(link, index) {
  const url = parseUrl(link.url);
  if (!link.title || !url) {
    console.warn("Skipped link with missing title or invalid url:", link);
    return null;
  }

  const isExternal = /^https?:$/.test(url.protocol) && url.origin !== window.location.origin;

  const anchor = document.createElement("a");
  anchor.className = "link" + (link.featured ? " link--featured" : "");
  anchor.href = link.url;

  if (isExternal) {
    anchor.target = "_blank";
    anchor.rel = (link.affiliate ? "sponsored " : "") + "noopener noreferrer";
  }

  // Optional icon
  if (ICONS[link.icon]) {
    const iconBox = document.createElement("span");
    iconBox.className = "link__icon";
    iconBox.innerHTML = icon(link.icon);
    anchor.appendChild(iconBox);
  }

  // Title and optional description (textContent keeps config text safe)
  const text = document.createElement("span");
  text.className = "link__text";

  const title = document.createElement("span");
  title.className = "link__title";
  title.textContent = link.title;
  text.appendChild(title);

  if (link.description) {
    const desc = document.createElement("span");
    desc.className = "link__desc";
    desc.textContent = link.description;
    text.appendChild(desc);
  }
  anchor.appendChild(text);

  // External indicator
  if (isExternal) {
    const arrow = document.createElement("span");
    arrow.className = "link__arrow";
    arrow.innerHTML = icon("external");
    anchor.appendChild(arrow);

    const note = document.createElement("span");
    note.className = "sr-only";
    note.textContent = " (opens in a new tab)";
    title.appendChild(note);
  }

  const item = document.createElement("li");
  item.style.setProperty("--i", index);
  item.appendChild(anchor);
  return item;
}

function renderLinks() {
  const list = $("links");
  const fragment = document.createDocumentFragment();
  LINKS.forEach((link, index) => {
    const item = createLink(link, index);
    if (item) fragment.appendChild(item);
  });
  list.appendChild(fragment);
}

function renderProfile() {
  const initials = SITE.monogram ||
    SITE.brand.split(/\s+/).slice(0, 2).map((word) => word.charAt(0)).join("").toUpperCase();

  document.title = SITE.brand + " | Links";
  document.querySelector('meta[name="description"]').setAttribute("content", SITE.bio);

  $("wordmark").textContent = SITE.brand;
  $("brandName").textContent = SITE.brand;
  $("handle").textContent = SITE.handle;
  $("bio").textContent = SITE.bio;
  $("avatarText").textContent = initials;
  $("ageBadge").hidden = !SITE.showAgeBadge;
}

function renderFooter() {
  $("year").textContent = new Date().getFullYear();
  $("copyright").textContent = SITE.copyright || SITE.brand;

  if (SITE.disclosure) {
    $("disclosure").textContent = SITE.disclosure;
    $("disclosure").hidden = false;
  }
}


/* ==========================================================================
   4. AGE NOTICE
   No personal information is collected. If "remember" is on, a single
   "confirmed" flag is saved in the visitor's own browser storage.
   ========================================================================== */

function initAgeNotice() {
  const cfg = SITE.ageNotice;
  const dialog = $("ageDialog");
  const STORAGE_KEY = "ageNoticeConfirmed";

  if (!cfg.enabled || typeof dialog.showModal !== "function") return;

  try {
    if (cfg.remember && localStorage.getItem(STORAGE_KEY) === "yes") return;
  } catch (err) { /* storage unavailable: just show the notice */ }

  $("ageTitle").textContent = cfg.title;
  $("ageText").textContent = cfg.text;
  $("ageConfirm").textContent = cfg.confirmLabel;
  $("ageExit").textContent = cfg.exitLabel;
  $("ageExit").href = cfg.exitUrl;

  // Escape should not dismiss the notice
  dialog.addEventListener("cancel", (event) => event.preventDefault());

  $("ageConfirm").addEventListener("click", () => {
    try {
      if (cfg.remember) localStorage.setItem(STORAGE_KEY, "yes");
    } catch (err) { /* ignore */ }
    dialog.close();
  });

  dialog.showModal();
}


/* ==========================================================================
   5. START
   ========================================================================== */

renderProfile();
renderLinks();
renderFooter();
initAgeNotice();
