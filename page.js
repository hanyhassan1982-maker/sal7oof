const byId = (id) => document.getElementById(id);

function element(tag, text, className) {
  const node = document.createElement(tag);
  node.textContent = text;
  if (className) node.className = className;
  return node;
}

if (cafe.menuGroups.length || cafe.menuImages.length) {
  const menu = byId("menu-content");
  menu.replaceChildren();
  for (const [index, source] of cafe.menuImages.entries()) {
    const image = element("img", "", "menu-image");
    image.src = source;
    image.alt = `منيو سلحوف كافيه، صفحة ${index + 1}`;
    image.loading = "lazy";
    menu.append(image);
  }
  const prices = new Intl.NumberFormat("ar-EG");
  for (const group of cafe.menuGroups) {
    const section = element("section", "", "menu-group");
    section.append(element("h3", group.name));
    for (const item of group.items) {
      const row = element("div", "", "menu-item");
      row.append(element("span", item.name), element("b", `${prices.format(item.price)} جنيه`));
      section.append(row);
    }
    menu.append(section);
  }
}

if (cafe.walletNumber) {
  for (const wallet of document.querySelectorAll("[data-wallet-number]")) {
    const number = element("bdi", cafe.walletNumber);
    number.dir = "ltr";
    wallet.replaceChildren(number);
  }
  for (const copy of document.querySelectorAll("[data-copy-wallet]")) {
    const status = copy.parentElement.querySelector("[role=status]");
    copy.hidden = false;
    copy.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(cafe.walletNumber);
        status.textContent = "الرقم اتنسخ.";
      } catch {
        status.textContent = "ممكن تحدد الرقم الظاهر وتنسخه.";
      }
    });
  }
}

function showLink(id, url) {
  if (!url) return;
  const link = byId(`${id}-link`);
  link.href = url;
  link.hidden = false;
  byId(`${id}-text`).hidden = true;
}

showLink("instapay", cafe.instaPayUrl);
showLink("facebook", cafe.facebookUrl);
