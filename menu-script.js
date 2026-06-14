const asset = (name) => `img/${name}`;

const menuData = {
  main: [
    { id: "m1", name: "УНАГИ ДОН", price: 580, weight: "350 г", desc: "Угорь гриль, рис, соус унаги, кунжут", img: "картинка унаги дон.png", filter: "seafood", badge: "иконка острое svg.svg" },
    { id: "m2", name: "ТОНКАЦУ РАМЕН", price: 450, weight: "400 г", desc: "Свиной бульон, лапша, котлета Тонкацу, яйцо", img: "картинка тонкацу рамен.png", filter: "seafood", badge: "иконка хит svg.svg" },
    { id: "m3", name: "КАРААГЕ", price: 380, weight: "220 г", desc: "Жареная курица по-японски, маринад с имбирем", img: "картинка карааге.png", filter: "meat" },
    { id: "m4", name: "ВАГЮ ЯКИНИКУ", price: 980, weight: "180 г", desc: "Говядина Вагю A5, соус для якинику", img: "картинка вагю якинику.png", filter: "meat" },
    { id: "m5", name: "АЗИАТСКИЙ САЛАТ С ТОФУ", price: 420, weight: "250 г", desc: "Тофу, морковь, кинза, кунжут, краснокочанная капуста, соус", img: "картинка азиатский салат.png", filter: "seafood" },
    { id: "m6", name: "ПОКЕ С ЛОСОСЕМ", price: 520, weight: "300 г", desc: "Филе лосося, рис, авокадо, огурец, водоросли чука", img: "картинка поке.png", filter: "seafood", badge: "иконка РЕКОМЕНДУЕМ.svg" },
    { id: "m7", name: "КАЦУДОН", price: 550, weight: "350 г", desc: "Рис, свиная котлета, яйцо, зелёный лук, нори, соус", img: "картинка кацудон.svg", filter: "meat" },
    { id: "m8", name: "ВОК", price: 440, weight: "320 г", desc: "Лапша, курица, соус терияки, овощи вок, кунжут, чили соус", img: "картинка вок.svg", filter: "seafood", badge: "иконка острое svg.svg" },
  ],
  desserts: [
    { id: "d1", name: "МАТЧА ТИРАМИСУ", price: 400, weight: "180 г", desc: "Нежный тирамису с матча", img: "картинка матча тирамису.png", filter: "pastry", badge: "иконка новое svg.svg" },
    { id: "d2", name: "МОТИ АССОРТИ", price: 350, weight: "150 г", desc: "Рисовое тесто, мороженое разных вкусов", img: "картинка моти ассорти.png", filter: "pastry" },
    { id: "d3", name: "ПАННА КОТТА", price: 350, weight: "150 г", desc: "Нежный сливочный десерт с ягодным соусом", img: "картинка панна котта.png", filter: "japanese", badge: "кнопка японский десерт svg.svg" },
    { id: "d4", name: "ТАЙЯКИ С АДЗУКИ", price: 290, weight: "150 г", desc: "Японская вафля, начинка из адзуки, ванильный крем", img: "картинка тайяки.png", filter: "japanese", badge: "кнопка японский десерт svg.svg" },
    { id: "d5", name: "ДАНГО", price: 300, weight: "120 г", desc: "Рисовые шарики на шпажке, сладкий соус митараши", img: "картинка данго.svg", filter: "japanese", badge: "кнопка японский десерт svg.svg" },
    { id: "d6", name: "ШОКОЛАДНЫЙ ФОНДАН", price: 430, weight: "150 г", desc: "Теплый кекс, жидкий шоколад, шарик мороженого", img: "картинка фондан.svg", filter: "pastry" },
    { id: "d7", name: "ДАЙФУКУ", price: 270, weight: "120 г", desc: "Рисовый моти, сладкая красная фасоль, клубника", img: "картинка дайфуку.svg", filter: "japanese", badge: "кнопка японский десерт svg.svg" },
    { id: "d8", name: "КОТО-ПУДИНГ", price: 450, weight: "150 г", desc: "Пудинг, карамельный соус, боба, цветочное желе сакуры", img: "картинка  кото-пудинг.svg", filter: "japanese", badge: "иконка хит svg.svg", extraBadge: "кнопка японский десерт svg.svg", extraBadgeClass: "dish-badge-left-top" },
  ],
  drinks: [
    { id: "dr1", name: "СЕНЧА", price: 300, weight: "400 мл", desc: "Японский зеленый чай", img: "картинка сенча.png", filter: "tea" },
    { id: "dr2", name: "ТАЙСКИЙ МОЛОЧНЫЙ ЧАЙ", price: 350, weight: "400 мл", desc: "Тайский чай, сгущенное молоко, сливки, боба", img: "картинка молочный тайский чай.png", filter: "tea" },
    { id: "dr3", name: "ЗОЛОТОЙ УЛУН", price: 250, weight: "300 мл", desc: "Легкий китайский улун с цветочным ароматом", img: "картинка улун.png", filter: "tea" },
    { id: "dr4", name: "ЛАТТЕ", price: 220, weight: "200 мл", desc: "Эспрессо, горячее молоко, молочная пенка", img: "картинка латте.png", filter: "coffee" },
    { id: "dr5", name: "ВЬЕТНАМСКИЙ ЯИЧНЫЙ КОФЕ", price: 400, weight: "200 мл", desc: "Кофе, сгущенное молоко, яичный крем", img: "картинка вьетнамский кофе.png", filter: "coffee" },
    { id: "dr6", name: "КИБЕР-ЛИМОНАД", price: 220, weight: "400 мл", desc: "Освежающий лимонад с лаймом", img: "картинка кибер-лимонад.png", filter: "lemonade" },
    { id: "dr7", name: "ЯГОДНЫЙ ФИЗЗ", price: 220, weight: "400 мл", desc: "Газированный лимонад с ягодами", img: "картинка ягодный физз.png", filter: "lemonade" },
    { id: "dr8", name: "НЕБЕСНАЯ ГАЗИРОВКА", price: 220, weight: "400 мл", desc: "Легкая газировка со вкусом тропиков", img: "картинка небесная газировка.png", filter: "lemonade" },
  ],
};

const cartKey = "totorozaki_cart";
const state = {
  main: { filter: "all", offset: 0 },
  desserts: { filter: "all", offset: 0 },
  drinks: { filter: "all", offset: 0 },
};

const categoryMeta = {
  main: { label: "Основные блюда", frame: "img/Group 22.png", className: "panel-main" },
  desserts: { label: "Десерты", frame: "img/Group 23.png", className: "panel-desserts" },
  drinks: { label: "Напитки", frame: "img/Group 24.png", className: "panel-drinks" },
};

const categoryFilters = {
  main: [
    { filter: "seafood", label: "Морепродукты", icon: "кнопка рамен svg.svg" },
    { filter: "meat", label: "Мясо", icon: "кнопка рагу svg.svg" },
  ],
  desserts: [
    { filter: "pastry", label: "Пирожные", icon: "кнопка пирожное svg.svg" },
    { filter: "japanese", label: "Японские десерты", icon: "кнопка японский десерт svg.svg" },
  ],
  drinks: [
    { filter: "tea", label: "Чай", icon: "кнопка чай svg.svg" },
    { filter: "coffee", label: "Кофе", icon: "кнопка кофе svg.svg" },
    { filter: "lemonade", label: "Лимонады", icon: "кнопка лимонад svg.svg" },
  ],
};

let activeModalCategory = null;
let openPanelModal = null;
let panelModalOffset = 0;

function applyInitialFilterFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const category = params.get("category");
  const filter = params.get("filter");
  if (!category || !filter || !state[category]) return;

  const isValidFilter = (categoryFilters[category] || []).some((item) => item.filter === filter);
  if (!isValidFilter) return;

  state[category].filter = filter;
  state[category].offset = 0;
}

function openInitialPopupFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const category = params.get("category");
  if (params.get("popup") !== "1" || !category || !state[category] || typeof openPanelModal !== "function") return;

  openPanelModal(category);
}

const cartIcon = '<img src="img/Group 12.svg" alt="" draggable="false">';

function getCart() {
  try {
    return JSON.parse(sessionStorage.getItem(cartKey)) || {};
  } catch {
    return {};
  }
}

function saveCart(cart) {
  sessionStorage.setItem(cartKey, JSON.stringify(cart));
}

function allItems() {
  return Object.values(menuData).flat();
}

function findItem(id) {
  return allItems().find((item) => item.id === id);
}

function updateCartBadge() {
  const total = Object.values(getCart()).reduce((sum, entry) => sum + entry.qty, 0);
  const badge = document.getElementById("cartBadge");
  if (!badge) return;
  badge.hidden = total === 0;
  badge.textContent = total;
}

function addToCart(id) {
  const item = findItem(id);
  if (!item) return;
  const cart = getCart();
  if (cart[id]) {
    cart[id].qty += 1;
  } else {
    cart[id] = {
      qty: 1,
      item: {
        ...item,
        img: item.img ? `img/${item.img}` : item.img,
        badge: item.badge ? `img/${item.badge}` : item.badge,
        extraBadge: item.extraBadge ? `img/${item.extraBadge}` : item.extraBadge,
      },
    };
  }
  saveCart(cart);
  updateCartBadge();
}

function cardTemplate(item, category) {
  const wideDrink = category === "drinks" && item.id === "dr3";
  const tallDrink = category === "drinks" && ["dr2", "dr5", "dr6", "dr7", "dr8"].includes(item.id);
  return `
    <article class="dish-card ${category === "drinks" ? "compact" : ""} ${wideDrink ? "drink-card-wide" : ""} ${tallDrink ? "drink-card-tall" : ""}" data-id="${item.id}">
      ${item.badge ? `<img class="dish-badge" src="${asset(item.badge)}" alt="" draggable="false" />` : ""}
      ${item.extraBadge ? `<img class="dish-badge ${item.extraBadgeClass || ""}" src="${asset(item.extraBadge)}" alt="" draggable="false" />` : ""}
      <div class="dish-image-wrap">
        <img class="dish-img" src="${asset(item.img)}" alt="${item.name}" draggable="false" />
      </div>
      <span class="dish-line"></span>
      <h3 class="dish-name">${item.name}</h3>
      <p class="dish-desc">${item.desc}</p>
      <div class="dish-price">${item.price} р</div>
      <div class="dish-weight">${item.weight}</div>
      <button class="add-btn" type="button" data-id="${item.id}" aria-label="Добавить ${item.name} в корзину">${cartIcon}</button>
    </article>
  `;
}

function filteredItems(category) {
  const filter = state[category].filter;
  return menuData[category].filter((item) => filter === "all" || item.filter === filter);
}

function visibleRows(panel) {
  const shell = panel.querySelector(".items-shell");
  const card = panel.querySelector(".dish-card");
  if (!shell || !card) return 1;
  const gap = parseFloat(getComputedStyle(panel.querySelector(".items-grid")).rowGap) || 0;
  return Math.max(1, Math.floor((shell.clientHeight + gap) / (card.offsetHeight + gap)));
}

function totalRows(category) {
  return Math.ceil(filteredItems(category).length / 2);
}

function categoryLabel(category) {
  const panel = document.querySelector(`[data-category="${category}"]`);
  return panel?.getAttribute("aria-label") || category;
}

function buildFilterButtons(category) {
  return (categoryFilters[category] || [])
    .map(
      ({ filter, label, icon }) => `
        <button class="filter-btn" type="button" data-filter="${filter}" aria-label="${label}">
          <img src="${asset(icon)}" alt="" draggable="false" />
        </button>
      `,
    )
    .join("");
}

function syncFilterButtons(category) {
  const active = state[category].filter;
  const panel = document.querySelector(`[data-category="${category}"]`);
  panel?.querySelectorAll(".filter-btn").forEach((button) => {
    button.classList.toggle("active", active !== "all" && button.dataset.filter === active);
  });

  const modalFilters = document.getElementById("panelModalFilters");
  modalFilters?.querySelectorAll(".filter-btn").forEach((button) => {
    button.classList.toggle("active", active !== "all" && button.dataset.filter === active);
  });
}

function refreshPanelModal(category) {
  if (activeModalCategory !== category) return;
  const modal = document.getElementById("panelModal");
  if (!modal || modal.hidden) return;

  const card = document.getElementById("panelModalCard");
  const frame = document.getElementById("panelModalFrame");
  const title = document.getElementById("panelModalTitle");
  const countNode = document.getElementById("panelModalCount");
  const grid = document.getElementById("panelModalGrid");
  const filters = document.getElementById("panelModalFilters");
  if (!card || !frame || !title || !countNode || !grid || !filters) return;

  const meta = categoryMeta[category] || categoryMeta.main;
  const items = filteredItems(category);

  title.textContent = categoryLabel(category).toUpperCase();
  frame.src = meta.frame;
  card.classList.remove("panel-main", "panel-desserts", "panel-drinks");
  card.classList.add(meta.className);
  filters.innerHTML = buildFilterButtons(category);
  filters.querySelectorAll(".filter-btn").forEach((button) => {
    button.addEventListener("click", () => setCategoryFilter(category, button.dataset.filter));
  });
  countNode.textContent = items.length
    ? `${items.length} ${items.length === 1 ? "товар" : items.length >= 2 && items.length <= 4 ? "товара" : "товаров"}`
    : "В этой категории пока нет товаров";
  grid.innerHTML = items.length ? items.map((item) => cardTemplate(item, category)).join("") : '<p class="panel-modal-empty">Товары не найдены.</p>';
  grid.querySelectorAll(".add-btn").forEach((button) => {
    button.addEventListener("click", () => addToCart(button.dataset.id));
  });
  panelModalOffset = 0;
  syncFilterButtons(category);
  requestAnimationFrame(updatePanelModalScroll);
}

function panelModalRows() {
  if (!activeModalCategory) return 0;
  return Math.ceil(filteredItems(activeModalCategory).length / 3);
}

function panelModalVisibleRows() {
  return 2;
}

function updatePanelModalScroll() {
  const shell = document.getElementById("panelModalItemsShell");
  const grid = document.getElementById("panelModalGrid");
  const thumb = document.getElementById("panelModalScrollThumb");
  if (!shell || !grid || !thumb) return;

  if (window.matchMedia("(max-width: 700px)").matches) {
    shell.style.height = "auto";
    grid.style.transform = "";
    thumb.style.height = "100%";
    thumb.style.top = "0";
    return;
  }

  const rows = panelModalRows();
  const visible = panelModalVisibleRows();
  const max = Math.max(0, rows - visible);
  panelModalOffset = Math.max(0, Math.min(panelModalOffset, max));
  const card = grid.querySelector(".dish-card");
  const gap = parseFloat(getComputedStyle(grid).rowGap) || 0;
  const step = card ? card.offsetHeight + gap : 0;
  if (card) {
    shell.style.height = `${card.offsetHeight * visible + gap * Math.max(0, visible - 1)}px`;
  }
  grid.style.transform = `translateY(-${panelModalOffset * step}px)`;
  const ratio = visible >= rows || !rows ? 1 : visible / rows;
  const thumbHeight = Math.max(18, ratio * 100);
  thumb.style.height = `${thumbHeight}%`;
  thumb.style.top = max ? `${(panelModalOffset / max) * (100 - thumbHeight)}%` : "0";
}

function setPanelModalOffset(nextOffset) {
  panelModalOffset = nextOffset;
  updatePanelModalScroll();
}

function setCategoryFilter(category, nextFilter) {
  const same = state[category].filter === nextFilter;
  state[category].filter = same ? "all" : nextFilter;
  state[category].offset = 0;
  renderCategory(category);
  syncFilterButtons(category);
  refreshPanelModal(category);
}

function setScrollOffset(panel, nextOffset) {
  const category = panel.dataset.category;
  const rows = totalRows(category);
  const visible = visibleRows(panel);
  const max = Math.max(0, rows - visible);
  state[category].offset = Math.max(0, Math.min(nextOffset, max));
  updateScroll(panel);
}

function updateScroll(panel) {
  if (window.matchMedia("(max-width: 700px)").matches) {
    const grid = panel.querySelector(".items-grid");
    const filterRow = panel.querySelector(".filter-row");
    const thumb = panel.querySelector(".scroll-thumb");
    if (grid) grid.style.transform = "";
    if (filterRow) filterRow.style.transform = "";
    if (thumb) {
      thumb.style.height = "100%";
      thumb.style.top = "0";
    }
    return;
  }

  const category = panel.dataset.category;
  const grid = panel.querySelector(".items-grid");
  const filterRow = panel.querySelector(".filter-row");
  const thumb = panel.querySelector(".scroll-thumb");
  const rows = totalRows(category);
  const visible = visibleRows(panel);
  const max = Math.max(0, rows - visible);
  state[category].offset = Math.max(0, Math.min(state[category].offset, max));
  const card = panel.querySelector(".dish-card");
  const gap = parseFloat(getComputedStyle(grid).rowGap) || 0;
  const step = card ? card.offsetHeight + gap : 0;
  const offsetY = state[category].offset * step;
  grid.style.transform = `translateY(-${offsetY}px)`;
  if (filterRow) filterRow.style.transform = `translateY(-${offsetY}px)`;
  const ratio = visible >= rows ? 1 : visible / rows;
  const thumbHeight = Math.max(18, ratio * 100);
  thumb.style.height = `${thumbHeight}%`;
  thumb.style.top = max ? `${(state[category].offset / max) * (100 - thumbHeight)}%` : "0";
}

function renderCategory(category) {
  const panel = document.querySelector(`[data-category="${category}"]`);
  const grid = document.getElementById(`items-${category}`);
  grid.innerHTML = filteredItems(category).map((item) => cardTemplate(item, category)).join("");
  grid.querySelectorAll(".add-btn").forEach((button) => {
    button.addEventListener("click", () => addToCart(button.dataset.id));
  });
  syncFilterButtons(category);
  requestAnimationFrame(() => updateScroll(panel));
}

function initFilters() {
  document.querySelectorAll(".menu-panel").forEach((panel) => {
    panel.querySelectorAll(".filter-btn").forEach((button) => {
      button.addEventListener("click", () => {
        const category = panel.dataset.category;
        setCategoryFilter(category, button.dataset.filter);
      });
    });
  });
}

function initPanelModal() {
  const modal = document.getElementById("panelModal");
  const card = document.getElementById("panelModalCard");
  const grid = document.getElementById("panelModalGrid");
  const shell = document.getElementById("panelModalItemsShell");
  const closeButton = document.getElementById("closePanelModal");
  const scrollUp = document.getElementById("panelModalScrollUp");
  const scrollDown = document.getElementById("panelModalScrollDown");
  const scrollTrack = document.getElementById("panelModalScrollTrack");
  const scrollThumb = document.getElementById("panelModalScrollThumb");
  let lastFocus = null;

  const closeModal = () => {
    modal.hidden = true;
    grid.innerHTML = "";
    activeModalCategory = null;
    panelModalOffset = 0;
    if (lastFocus && typeof lastFocus.focus === "function") {
      lastFocus.focus();
    }
    lastFocus = null;
  };

  openPanelModal = (category, trigger) => {
    lastFocus = trigger || null;
    modal.hidden = false;
    activeModalCategory = category;
    panelModalOffset = 0;
    refreshPanelModal(category);
    closeButton.focus();
  };

  document.querySelectorAll(".menu-panel .expand-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const panel = button.closest(".menu-panel");
      if (!panel) return;
      openPanelModal(panel.dataset.category, button);
    });
  });

  closeButton.addEventListener("click", closeModal);

  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeModal();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) {
      closeModal();
    }
  });

  scrollUp?.addEventListener("click", () => {
    setPanelModalOffset(panelModalOffset - 1);
  });

  scrollDown?.addEventListener("click", () => {
    setPanelModalOffset(panelModalOffset + 1);
  });

  shell?.addEventListener(
    "wheel",
    (event) => {
      if (window.matchMedia("(max-width: 700px)").matches || modal.hidden) return;
      event.preventDefault();
      setPanelModalOffset(panelModalOffset + (event.deltaY > 0 ? 1 : -1));
    },
    { passive: false },
  );

  if (scrollTrack && scrollThumb) {
    const dragState = { pointerId: null, grabOffset: 0 };

    const updateFromPointer = (clientY, centerThumb) => {
      const rows = panelModalRows();
      const visible = panelModalVisibleRows();
      const max = Math.max(0, rows - visible);
      if (!max) {
        setPanelModalOffset(0);
        return;
      }

      const trackRect = scrollTrack.getBoundingClientRect();
      const thumbRect = scrollThumb.getBoundingClientRect();
      const topLimit = Math.max(0, trackRect.height - thumbRect.height);
      const localY = clientY - trackRect.top;
      const rawTop = centerThumb ? localY - dragState.grabOffset : localY - thumbRect.height / 2;
      const thumbTop = Math.max(0, Math.min(rawTop, topLimit));
      const offset = topLimit ? Math.round((thumbTop / topLimit) * max) : 0;
      setPanelModalOffset(offset);
    };

    const startDrag = (event, fromThumb) => {
      if (window.matchMedia("(max-width: 700px)").matches || modal.hidden) return;
      event.preventDefault();
      dragState.pointerId = event.pointerId;
      if (fromThumb) {
        const thumbRect = scrollThumb.getBoundingClientRect();
        dragState.grabOffset = event.clientY - thumbRect.top;
      } else {
        dragState.grabOffset = scrollThumb.getBoundingClientRect().height / 2;
      }
      scrollTrack.setPointerCapture(event.pointerId);
      updateFromPointer(event.clientY, true);
    };

    const moveDrag = (event) => {
      if (dragState.pointerId !== event.pointerId) return;
      event.preventDefault();
      updateFromPointer(event.clientY, true);
    };

    const endDrag = (event) => {
      if (dragState.pointerId !== event.pointerId) return;
      dragState.pointerId = null;
      dragState.grabOffset = 0;
      if (scrollTrack.hasPointerCapture(event.pointerId)) {
        scrollTrack.releasePointerCapture(event.pointerId);
      }
    };

    scrollTrack.addEventListener("pointerdown", (event) => {
      startDrag(event, event.target === scrollThumb);
    });
    scrollTrack.addEventListener("pointermove", moveDrag);
    scrollTrack.addEventListener("pointerup", endDrag);
    scrollTrack.addEventListener("pointercancel", endDrag);
    scrollTrack.addEventListener("lostpointercapture", endDrag);
  }
}

function initScrollButtons() {
  document.querySelectorAll(".menu-panel").forEach((panel) => {
    const category = panel.dataset.category;
    panel.querySelector(".scroll-up").addEventListener("click", () => {
      setScrollOffset(panel, state[category].offset - 1);
    });
    panel.querySelector(".scroll-down").addEventListener("click", () => {
      setScrollOffset(panel, state[category].offset + 1);
    });
    panel.querySelector(".items-shell").addEventListener(
      "wheel",
      (event) => {
        if (window.matchMedia("(max-width: 700px)").matches) return;
        event.preventDefault();
        setScrollOffset(panel, state[category].offset + (event.deltaY > 0 ? 1 : -1));
      },
      { passive: false },
    );
  });
}

function initScrollDrag() {
  document.querySelectorAll(".menu-panel").forEach((panel) => {
    const track = panel.querySelector(".scroll-track");
    const thumb = panel.querySelector(".scroll-thumb");
    if (!track || !thumb) return;

    const dragState = { pointerId: null, grabOffset: 0 };

    const updateFromPointer = (clientY, centerThumb) => {
      const category = panel.dataset.category;
      const rows = totalRows(category);
      const visible = visibleRows(panel);
      const max = Math.max(0, rows - visible);
      if (!max) {
        setScrollOffset(panel, 0);
        return;
      }

      const trackRect = track.getBoundingClientRect();
      const thumbRect = thumb.getBoundingClientRect();
      const topLimit = Math.max(0, trackRect.height - thumbRect.height);
      const localY = clientY - trackRect.top;
      const rawTop = centerThumb ? localY - dragState.grabOffset : localY - thumbRect.height / 2;
      const thumbTop = Math.max(0, Math.min(rawTop, topLimit));
      const offset = topLimit ? Math.round((thumbTop / topLimit) * max) : 0;
      setScrollOffset(panel, offset);
    };

    const startDrag = (event, fromThumb) => {
      if (window.matchMedia("(max-width: 700px)").matches) return;
      event.preventDefault();
      dragState.pointerId = event.pointerId;
      if (fromThumb) {
        const thumbRect = thumb.getBoundingClientRect();
        dragState.grabOffset = event.clientY - thumbRect.top;
      } else {
        dragState.grabOffset = thumb.getBoundingClientRect().height / 2;
      }
      track.setPointerCapture(event.pointerId);
      updateFromPointer(event.clientY, true);
    };

    const moveDrag = (event) => {
      if (dragState.pointerId !== event.pointerId) return;
      event.preventDefault();
      updateFromPointer(event.clientY, true);
    };

    const endDrag = (event) => {
      if (dragState.pointerId !== event.pointerId) return;
      dragState.pointerId = null;
      dragState.grabOffset = 0;
      if (track.hasPointerCapture(event.pointerId)) {
        track.releasePointerCapture(event.pointerId);
      }
    };

    track.addEventListener("pointerdown", (event) => {
      startDrag(event, event.target === thumb);
    });
    track.addEventListener("pointermove", moveDrag);
    track.addEventListener("pointerup", endDrag);
    track.addEventListener("pointercancel", endDrag);
    track.addEventListener("lostpointercapture", endDrag);
  });
}

function initModal() {
  const modal = document.getElementById("waiterModal");
  const closeButton = modal?.querySelector('[data-close="waiterModal"]');
  document.getElementById("waiterBtn").addEventListener("click", () => {
    modal.hidden = false;
  });
  closeButton?.addEventListener("click", () => {
    modal.hidden = true;
  });
  modal.addEventListener("click", (event) => {
    if (event.target === modal) modal.hidden = true;
  });
}

window.addEventListener("resize", () => {
  document.querySelectorAll(".menu-panel").forEach(updateScroll);
  updatePanelModalScroll();
});

document.addEventListener("DOMContentLoaded", () => {
  applyInitialFilterFromUrl();
  renderCategory("main");
  renderCategory("desserts");
  renderCategory("drinks");
  initFilters();
  initPanelModal();
  openInitialPopupFromUrl();
  initScrollButtons();
  initScrollDrag();
  initModal();
  updateCartBadge();
});
