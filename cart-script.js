let cartScrollOffset = 0;

document.addEventListener("DOMContentLoaded", () => {
  updateStageScale();
  renderCart();
  initCartScroll();
  bindModal("waiterModal", "waiterBtn");
  document.getElementById("payBtn").addEventListener("click", showPayModal);
  document.getElementById("closePay").addEventListener("click", afterPay);
  document.querySelectorAll("[data-close]").forEach((button) => {
    button.addEventListener("click", () => closeLocalModal(button.dataset.close));
  });
});

window.addEventListener("resize", () => {
  updateStageScale();
  updateCartScrollThumb();
});

function updateStageScale() {
  const scale = Math.max(window.innerWidth / 1200, window.innerHeight / 675);
  document.documentElement.style.setProperty("--stage-scale", String(scale));
}

function activeCart() {
  return loadCart();
}

function cartItems() {
  return Object.values(activeCart());
}

function isCartEmpty() {
  return cartItems().length === 0;
}

function setPayError(message = "") {
  const error = document.getElementById("payError");
  if (!error) return;
  error.textContent = message;
  error.classList.toggle("is-visible", Boolean(message));
}

function renderCart() {
  const list = document.getElementById("cart-items-list");
  const items = cartItems();

  list.innerHTML = items.length
    ? `<div class="cart-list-track">${items.map(({ item, qty }, index) => cardTemplate(item, qty, index)).join("")}</div>`
    : '<p class="cart-empty">корзина пуста</p>';
  list.querySelectorAll("[data-delta]").forEach((button) => {
    button.addEventListener("click", () => changeQty(button.dataset.id, Number(button.dataset.delta)));
  });

  cartScrollOffset = 0;
  list.style.transform = "";
  setPayError();
  updateSummary();
  updateTableDishes();
  updateCartScrollThumb();
  updateCartBadge();
}

function cartScrollElements() {
  return {
    list: document.getElementById("cart-items-list"),
    track: document.querySelector(".cart-list-track"),
    scrollTrack: document.querySelector(".cart-scroll .scroll-track"),
    thumb: document.getElementById("thumb-cart"),
    upArrow: document.querySelector(".cart-scroll .scroll-arrow.up"),
    downArrow: document.querySelector(".cart-scroll .scroll-arrow.down"),
  };
}

function cartScrollStep() {
  const { track } = cartScrollElements();
  const card = track?.querySelector(".cart-card");
  if (!card) return 0;
  const styles = getComputedStyle(card);
  const marginBottom = parseFloat(styles.marginBottom) || 0;
  return card.offsetHeight + marginBottom;
}

function cartScrollMetrics() {
  const { list, track, scrollTrack } = cartScrollElements();
  if (!list || !track || !scrollTrack) {
    return { maxOffset: 0, trackHeight: 0, thumbHeight: 0, thumbTravel: 0 };
  }

  const maxOffset = Math.max(0, track.scrollHeight - list.clientHeight);
  const trackHeight = scrollTrack.clientHeight;
  const visibleRatio = track.scrollHeight ? Math.min(1, list.clientHeight / track.scrollHeight) : 1;
  const thumbHeight = Math.max(36, trackHeight * visibleRatio);
  const thumbTravel = Math.max(0, trackHeight - thumbHeight);
  return { maxOffset, trackHeight, thumbHeight, thumbTravel };
}

function applyCartScroll() {
  const { list, track, thumb } = cartScrollElements();
  if (!list || !thumb) return;

  if (window.matchMedia("(max-width: 700px)").matches) {
    if (track) track.style.transform = "";
    thumb.style.height = "100%";
    thumb.style.top = "0";
    return;
  }

  const { maxOffset, thumbHeight, thumbTravel } = cartScrollMetrics();
  cartScrollOffset = Math.max(0, Math.min(cartScrollOffset, maxOffset));

  if (track) {
    track.style.transform = `translateY(-${cartScrollOffset}px)`;
  }

  thumb.style.height = `${thumbHeight}px`;
  thumb.style.top = maxOffset ? `${(cartScrollOffset / maxOffset) * thumbTravel}px` : "0";
}

function setCartScrollOffset(nextOffset) {
  cartScrollOffset = nextOffset;
  applyCartScroll();
}

function updateCartScrollThumb() {
  applyCartScroll();
}

function initCartScroll() {
  const { list, scrollTrack, thumb, upArrow, downArrow } = cartScrollElements();
  if (!list || !scrollTrack || !thumb || !upArrow || !downArrow) return;

  const stepScroll = (direction) => {
    const step = cartScrollStep();
    if (!step) return;
    setCartScrollOffset(cartScrollOffset + direction * step);
  };

  upArrow.addEventListener("click", () => stepScroll(-1));
  downArrow.addEventListener("click", () => stepScroll(1));

  list.addEventListener(
    "wheel",
    (event) => {
      if (window.matchMedia("(max-width: 700px)").matches) return;
      event.preventDefault();
      stepScroll(event.deltaY > 0 ? 1 : -1);
    },
    { passive: false },
  );

  const dragState = { pointerId: null, grabOffset: 0 };

  const updateFromPointer = (clientY, fromThumb) => {
    const { maxOffset, thumbTravel } = cartScrollMetrics();
    if (!maxOffset) {
      setCartScrollOffset(0);
      return;
    }

    const trackRect = scrollTrack.getBoundingClientRect();
    const thumbRect = thumb.getBoundingClientRect();
    const localY = clientY - trackRect.top;
    const rawTop = fromThumb ? localY - dragState.grabOffset : localY - thumbRect.height / 2;
    const thumbTop = Math.max(0, Math.min(rawTop, thumbTravel));
    const nextOffset = thumbTravel ? (thumbTop / thumbTravel) * maxOffset : 0;
    setCartScrollOffset(nextOffset);
  };

  scrollTrack.addEventListener("pointerdown", (event) => {
    if (window.matchMedia("(max-width: 700px)").matches) return;
    event.preventDefault();
    dragState.pointerId = event.pointerId;
    if (event.target === thumb) {
      const thumbRect = thumb.getBoundingClientRect();
      dragState.grabOffset = event.clientY - thumbRect.top;
    } else {
      dragState.grabOffset = thumb.getBoundingClientRect().height / 2;
    }
    scrollTrack.setPointerCapture(event.pointerId);
    updateFromPointer(event.clientY, true);
  });

  scrollTrack.addEventListener("pointermove", (event) => {
    if (dragState.pointerId !== event.pointerId) return;
    event.preventDefault();
    updateFromPointer(event.clientY, true);
  });

  const endDrag = (event) => {
    if (dragState.pointerId !== event.pointerId) return;
    dragState.pointerId = null;
    dragState.grabOffset = 0;
    if (scrollTrack.hasPointerCapture(event.pointerId)) {
      scrollTrack.releasePointerCapture(event.pointerId);
    }
  };

  scrollTrack.addEventListener("pointerup", endDrag);
  scrollTrack.addEventListener("pointercancel", endDrag);
  scrollTrack.addEventListener("lostpointercapture", endDrag);
}

function formatCartItemName(name) {
  const normalized = String(name || "").toLocaleLowerCase("ru");
  return normalized ? normalized.charAt(0).toLocaleUpperCase("ru") + normalized.slice(1) : "";
}

function cardTemplate(item, qty, index) {
  return `
    <article class="cart-card card-${index + 1}" data-id="${item.id}">
      <span class="product-orb"><img src="${item.img}" alt="" draggable="false" /></span>
      <h2>${formatCartItemName(item.name)}</h2>
      <p>${item.weight}</p>
      <strong>${(item.price * qty).toLocaleString("ru")} р</strong>
      <div class="qty-control" aria-label="Количество ${item.name}">
        <button class="qty minus" type="button" data-id="${item.id}" data-delta="-1" aria-label="Уменьшить ${item.name}"></button>
        <span class="qty-value">${qty}</span>
        <button class="qty plus" type="button" data-id="${item.id}" data-delta="1" aria-label="Увеличить ${item.name}"></button>
      </div>
    </article>
  `;
}

function changeQty(id, delta) {
  const cart = loadCart();
  if (!cart[id]) return;
  cart[id].qty += delta;
  if (cart[id].qty <= 0) delete cart[id];
  saveCart(cart);
  renderCart();
}

function updateSummary() {
  const bonuses = loadBonuses();
  if (isCartEmpty()) {
    document.getElementById("sum-total").textContent = "0 р";
    document.getElementById("sum-service").textContent = "0 р";
    document.getElementById("sum-bonuses").textContent = "- 0 р";
    document.getElementById("sum-final").textContent = "0 р";
    document.getElementById("bonuses-display").textContent = bonuses;
    return;
  }

  const { subtotal, service, bonusRedeem, total } = calcCart(activeCart(), bonuses);
  document.getElementById("sum-total").textContent = `${subtotal.toLocaleString("ru")} р`;
  document.getElementById("sum-service").textContent = `${service.toLocaleString("ru")} р`;
  document.getElementById("sum-bonuses").textContent = `- ${bonusRedeem.toLocaleString("ru")} р`;
  document.getElementById("sum-final").textContent = `${total.toLocaleString("ru")} р`;
  document.getElementById("bonuses-display").textContent = bonuses;
}

function updateTableDishes() {
  const slots = [
    { dishLeft: "50%", dishTop: "10%", dishWidth: "17%", dishHeight: "42%", shadowLeft: "49%", shadowTop: "48%", shadowWidth: "10%", shadowHeight: "6%" },
    { dishLeft: "22%", dishTop: "37%", dishWidth: "22%", dishHeight: "28%", shadowLeft: "21%", shadowTop: "52%", shadowWidth: "21%", shadowHeight: "8%" },
    { dishLeft: "55%", dishTop: "29%", dishWidth: "23%", dishHeight: "30%", shadowLeft: "56%", shadowTop: "57%", shadowWidth: "16%", shadowHeight: "7%" },
    { dishLeft: "10%", dishTop: "23%", dishWidth: "18%", dishHeight: "26%", shadowLeft: "11%", shadowTop: "43%", shadowWidth: "15%", shadowHeight: "7%" },
    { dishLeft: "69%", dishTop: "18%", dishWidth: "16%", dishHeight: "24%", shadowLeft: "70%", shadowTop: "40%", shadowWidth: "11%", shadowHeight: "6%" },
    { dishLeft: "33%", dishTop: "46%", dishWidth: "21%", dishHeight: "24%", shadowLeft: "33%", shadowTop: "62%", shadowWidth: "17%", shadowHeight: "7%" },
    { dishLeft: "61%", dishTop: "45%", dishWidth: "20%", dishHeight: "23%", shadowLeft: "62%", shadowTop: "62%", shadowWidth: "15%", shadowHeight: "7%" },
    { dishLeft: "41%", dishTop: "22%", dishWidth: "16%", dishHeight: "22%", shadowLeft: "42%", shadowTop: "41%", shadowWidth: "12%", shadowHeight: "6%" },
  ];

  const itemKind = (item) => {
    if (item.id.startsWith("dr")) return "drink";
    if (item.id.startsWith("d")) return "dessert";
    return "main";
  };

  const kinds = {
    drink: { width: "17%", height: "40%", shadowWidth: "10%", shadowHeight: "6%" },
    dessert: { width: "22%", height: "27%", shadowWidth: "18%", shadowHeight: "8%" },
    main: { width: "23%", height: "29%", shadowWidth: "16%", shadowHeight: "7%" },
  };

  const tableItems = cartItems()
    .flatMap(({ item, qty }) => Array.from({ length: qty }, () => item))
    .slice(0, slots.length);

  document.getElementById("table-items").innerHTML = tableItems.map((item, index) => {
    const slot = slots[index];
    const kind = kinds[itemKind(item)];
    return `
      <span
        class="table-shadow"
        style="
          --shadow-left: ${slot.shadowLeft};
          --shadow-top: ${slot.shadowTop};
          --shadow-width: ${kind.shadowWidth || slot.shadowWidth};
          --shadow-height: ${kind.shadowHeight || slot.shadowHeight};
        "
      ></span>
      <img
        class="table-dish table-${itemKind(item)}"
        src="${item.img}"
        alt=""
        draggable="false"
        style="
          --dish-left: ${slot.dishLeft};
          --dish-top: ${slot.dishTop};
          --dish-width: ${kind.width || slot.dishWidth};
          --dish-height: ${kind.height || slot.dishHeight};
        "
      />
    `;
  }).join("");
}

function showPayModal() {
  if (isCartEmpty()) {
    setPayError("Ошибка: корзина пуста");
    return;
  }

  const bonuses = loadBonuses();
  const { earned } = calcCart(activeCart(), bonuses);
  document.getElementById("modal-bonuses-earned").textContent = `Начислено бонусов: +${earned}`;
  document.getElementById("payModal").hidden = false;
}

function afterPay() {
  const bonuses = loadBonuses();
  const { bonusRedeem, earned } = calcCart(activeCart(), bonuses);
  saveBonuses(bonuses - bonusRedeem + earned);
  saveCart({});
  closeLocalModal("payModal");
  window.location.href = "index.html";
}

function bindModal(modalId, triggerId) {
  const modal = document.getElementById(modalId);
  const trigger = document.getElementById(triggerId);
  trigger.addEventListener("click", () => { modal.hidden = false; });
  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeLocalModal(modalId);
  });
}

function closeLocalModal(id) {
  document.getElementById(id).hidden = true;
}
