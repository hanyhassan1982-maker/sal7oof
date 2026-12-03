const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
  return node;
}

const icons = {
  coffee: '<path d="M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5z"/><path d="M16 10h1.5a2.5 2.5 0 0 1 0 5H16M8 3c-1 1 1 2 0 3M12 3c-1 1 1 2 0 3"/>',
  sahlab: '<path d="M6 8h12l-1.5 11a2 2 0 0 1-2 2h-5a2 2 0 0 1-2-2z"/><path d="M6 8c0-2 2-3 3-3 1-2 5-2 6 0 1 0 3 1 3 3"/><circle cx="12" cy="13" r="1"/>',
  juice: '<path d="M7 8h10l-1.2 12a1.5 1.5 0 0 1-1.5 1.3H9.7a1.5 1.5 0 0 1-1.5-1.3z"/><path d="M13 8l2-5h3M7.5 13h9"/>',
  yogurt: '<path d="M5 9h14l-1.5 10a2 2 0 0 1-2 1.7h-7a2 2 0 0 1-2-1.7z"/><path d="M4 9h16M9 9c0-3 6-3 6 0"/>',
  tea: '<path d="M4 10h13v3a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6z"/><path d="M17 11h1a2 2 0 0 1 0 4h-1.5M3 21h16M9 3v4M13 4v3"/>',
  snack: '<path d="M8 3h8l1 4H7z"/><path d="M7 7h10l-1 14H8z"/><path d="M10 11h4"/>',
};
const icon = (key) =>
  `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[key] || icons.coffee}</svg>`;

/* ---------- Phone ---------- */
if (cafe.phone) {
  const tel = "tel:" + cafe.phone.replace(/\s+/g, "");
  $$("[data-phone]").forEach((n) => (n.textContent = cafe.phone));
  $$("[data-phone-link]").forEach((a) => (a.href = tel));
} else {
  $$("[data-phone-link]").forEach((a) => (a.hidden = true));
}

/* ---------- Ribbon ---------- */
const ribbon = $("[data-ribbon]");
if (ribbon) {
  const names = cafe.menuGroups.flatMap((g) => g.items.slice(0, 4).map((i) => i.name));
  const line = el("span", "ribbon-line");
  names.forEach((n) => { line.append(el("span", "", n), el("i", "", "✦")); });
  ribbon.append(line, line.cloneNode(true));
}

/* ---------- Menu ---------- */
const chips = $("[data-chips]");
const menu = $("[data-menu]");
for (const group of cafe.menuGroups) {
  const chip = el("a", "chip");
  chip.href = `#cat-${group.id}`;
  chip.setAttribute("role", "listitem");
  chip.innerHTML = icon(group.icon);
  chip.append(el("span", "", group.name));
  chips.append(chip);

  const card = el("section", `menu-card tone-${group.icon}`);
  card.id = `cat-${group.id}`;
  const head = el("header", "menu-card-head");
  const badge = el("span", "menu-icon");
  badge.innerHTML = icon(group.icon);
  head.append(badge, el("h3", "", group.name), el("span", "count", `${group.items.length} صنف`));
  card.append(head);

  const list = el("ul", "items");
  for (const item of group.items) {
    const li = el("li", "item");
    const price = el("b", "price");
    price.append(el("bdi", "", String(item.price)), el("small", "", cafe.currency));
    li.append(el("span", "name", item.name), el("span", "dots"), price);
    list.append(li);
  }
  card.append(list);
  menu.append(card);
}

/* highlight the chip of the category on screen */
const chipFor = (id) => $(`.chip[href="#${id}"]`);
if ("IntersectionObserver" in window) {
  const seen = new Map();
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => seen.set(e.target.id, e.intersectionRatio));
    let best = null, ratio = 0;
    seen.forEach((r, id) => { if (r > ratio) { ratio = r; best = id; } });
    $$(".chip").forEach((c) => c.classList.remove("active"));
    if (best) {
      const c = chipFor(best);
      c.classList.add("active");
      const cr = c.getBoundingClientRect(), br = chips.getBoundingClientRect();
      chips.scrollBy({ left: cr.left + cr.width / 2 - (br.left + br.width / 2), behavior: "smooth" });
    }
  }, { rootMargin: "-30% 0px -50% 0px", threshold: [0, .25, .5, 1] });
  $$(".menu-card").forEach((c) => io.observe(c));
}

/* ---------- Payment ---------- */
if (cafe.walletNumber) {
  $$("[data-wallet-number]").forEach((w) => {
    const b = el("bdi", "", cafe.walletNumber);
    b.dir = "ltr";
    w.replaceChildren(b);
  });
  $$("[data-copy-wallet]").forEach((btn) => {
    const status = btn.closest(".card-body").querySelector("[role=status]");
    btn.hidden = false;
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(cafe.walletNumber);
        status.textContent = "الرقم اتنسخ ✓";
      } catch {
        status.textContent = "ممكن تحدد الرقم الظاهر وتنسخه.";
      }
    });
  });
}

function showLink(id, url) {
  if (!url) return;
  const link = document.getElementById(`${id}-link`);
  link.href = url;
  link.hidden = false;
  document.getElementById(`${id}-text`).hidden = true;
}
showLink("instapay", cafe.instaPayUrl);
showLink("facebook", cafe.facebookUrl);
