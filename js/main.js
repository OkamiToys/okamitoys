{
  const $ = (id) => document.getElementById(id);
  const el = (tag, props = {}, ...kids) => {
    const node = Object.assign(document.createElement(tag), props);
    node.append(...kids);
    return node;
  };

  // Товар: фото, описание, цена и кнопка
  const showPhoto = ([file, alt], button) => {
    $("photo").src = `img/${file}.webp`;
    $("photo").alt = alt;
    for (const b of $("thumbs").children) b.setAttribute("aria-pressed", b === button);
  };

  const showProduct = (product) => {
    $("name").textContent = product.name;
    $("text").textContent = product.text;
    $("price").textContent = product.price || "Cena wkrótce";
    $("facts").replaceChildren(
      ...product.facts.map(([k, v]) => el("div", {}, el("dt", { textContent: k }), el("dd", { textContent: v })))
    );
    $("thumbs").replaceChildren(
      ...product.photos.map((photo) => {
        const button = el("button", { type: "button" },
          el("img", { src: `img/${photo[0]}-min.webp`, alt: photo[1], width: 120, height: 120 }));
        button.addEventListener("click", () => showPhoto(photo, button));
        return button;
      })
    );
    showPhoto(product.photos[0], $("thumbs").firstChild);

    const buy = $("buy");
    buy.href = product.buyUrl || "#kontakt";
    buy.textContent = product.buyUrl ? "Kup teraz" : "Jak zamówić";
    for (const b of $("picker").children) b.setAttribute("aria-pressed", b.product === product);
  };

  // Выбор игрушки появляется, когда товаров больше одного
  if (PRODUCTS.length > 1) {
    $("picker").hidden = false;
    $("picker").append(
      ...PRODUCTS.map((product) => {
        const button = el("button", { type: "button", product },
          el("img", { src: `img/${product.photos[0][0]}-min.webp`, alt: "", width: 64, height: 64 }), product.name);
        button.addEventListener("click", () => showProduct(product));
        return button;
      })
    );
  }
  showProduct(PRODUCTS[0]);

  // Контакты
  const contacts = [
    SHOP.allegro && el("a", { href: SHOP.allegro, textContent: "Nasze oferty na Allegro" }),
    SHOP.email && el("a", { href: `mailto:${SHOP.email}`, textContent: SHOP.email }),
    SHOP.phone && el("a", { href: `tel:${SHOP.phone.replace(/\s/g, "")}`, textContent: SHOP.phone }),
  ].filter(Boolean);
  if (contacts.length) {
    $("contact-text").textContent = "Napisz, zadzwoń albo zamów w naszych ofertach.";
    $("contacts").replaceChildren(...contacts);
  }
  $("company").textContent = SHOP.company;

  // Волчонок сжимает гниоток
  const wolf = $("wolf");
  const squeeze = (on) => wolf.classList.toggle("squeeze", on);
  wolf.addEventListener("pointerdown", () => squeeze(true));
  for (const type of ["pointerup", "pointercancel", "pointerleave", "blur"]) wolf.addEventListener(type, () => squeeze(false));
  wolf.addEventListener("contextmenu", (e) => e.preventDefault());
  wolf.addEventListener("keydown", (e) => { if (e.key === " " || e.key === "Enter") squeeze(true); });
  wolf.addEventListener("keyup", () => squeeze(false));
}
