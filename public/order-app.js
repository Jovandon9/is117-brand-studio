import {
  PRODUCT,
  STORAGE_KEY,
  money,
  validateOrder,
  readOrders,
  saveOrder,
} from "./order-model.js";

const layout = document.body.dataset.layout === "B" ? "B" : "A";
const root = document.querySelector("#order-app");
root.innerHTML = `
  <section class="shop-grid" aria-labelledby="product-title">
    <div class="product-art">
      <p class="eyebrow">ICED-T / The signature essential</p>
      <img src="assets/white-shirt.svg" width="800" height="880" alt="Plain white short-sleeved T-shirt">
      <p>White. Simple. Yours to style.</p>
    </div>
    <div class="buy-panel">
      <p class="eyebrow">Layout ${layout} / classroom demo</p>
      <h1 id="product-title">Never Loud.<br><span>Always Noticed.</span></h1>
      <p class="lead">The classic white T-shirt. Effortless style for evenings, friends, and rooms where first impressions matter.</p>
      <p class="unit-price">${money(PRODUCT.priceCents)} <span>USD per shirt · fictional price</span></p>
      <form id="order-form" novalidate>
        <fieldset aria-describedby="size-error"><legend>Choose your size</legend>
          <div class="sizes">${PRODUCT.sizes.map((size) => `<label><input type="radio" name="size" value="${size}"><span>${size}</span></label>`).join("")}</div>
          <p id="size-error" class="field-error" hidden></p>
        </fieldset>
        <div class="field"><label class="field-label" for="quantity">Quantity</label><input id="quantity" name="quantity" type="number" min="1" max="10" step="1" value="1" required aria-describedby="quantity-help quantity-error"><p id="quantity-help" class="hint">Whole numbers from 1 to 10.</p><p id="quantity-error" class="field-error" hidden></p></div>
        <div class="field"><label class="field-label" for="alias">Fictional name</label><input id="alias" name="alias" type="text" maxlength="40" required autocomplete="off" placeholder="Example: Demo Shopper" aria-describedby="alias-help alias-error"><p id="alias-help" class="hint">Use made-up information. No address or payment details needed.</p><p id="alias-error" class="field-error" hidden></p></div>
        <div class="order-summary" aria-label="Order total"><span>Total</span><output id="total" for="quantity" aria-live="polite">${money(PRODUCT.priceCents)}</output><p>No tax or shipping in this demo. Nothing will be charged or shipped.</p></div>
        <button class="primary" type="submit">Place demo order</button>
        <p id="form-status" role="alert"></p>
      </form>
      <section id="confirmation" class="confirmation" tabindex="-1" aria-labelledby="confirmation-title" hidden>
        <h2 id="confirmation-title">Demo order saved</h2>
        <p id="confirmation-detail"></p>
        <p>Copy your reference and total. Reload this page and find both in order history.</p>
        <a href="#history">Find it in order history</a>
        <button id="another-order" class="secondary" type="button">Start another demo order</button>
      </section>
    </div>
  </section>
  <section id="history" class="history" aria-labelledby="history-title">
    <div class="history-heading"><div><p class="eyebrow">Your browser only</p><h2 id="history-title">Order history</h2></div><button id="clear-history" class="secondary" type="button">Clear demo history</button></div>
    <p>Both layouts share history in this browser on this site. Private browsing, clearing site data, or switching devices can remove or hide it.</p>
    <p id="history-status" role="status"></p><ul id="history-list"></ul>
    <div id="clear-prompt" hidden><p>Remove all saved Iced-T demo orders from this browser?</p><button id="confirm-clear" class="secondary" type="button">Yes, clear demo history</button> <button id="cancel-clear" class="secondary" type="button">Keep history</button></div>
  </section>`;

const form = document.querySelector("#order-form");
const total = document.querySelector("#total");
const status = document.querySelector("#form-status");
const confirmation = document.querySelector("#confirmation");
const submit = form.querySelector('button[type="submit"]');
const historyStatus = document.querySelector("#history-status");
let submitted = false;
let validationStarted = false;
const input = () => ({
  size: form.querySelector('[name="size"]:checked')?.value,
  quantity: form.elements.quantity.value,
  alias: form.elements.alias.value,
});

function renderHistory() {
  const list = document.querySelector("#history-list");
  list.replaceChildren();
  try {
    const orders = readOrders(window.localStorage);
    historyStatus.textContent = orders.length
      ? `${orders.length} saved demo order${orders.length === 1 ? "" : "s"}.`
      : "No demo orders saved yet.";
    for (const order of orders) {
      const li = document.createElement("li");
      const title = document.createElement("strong");
      title.textContent = `${order.reference} · ${money(order.totalCents)}`;
      const detail = document.createElement("p");
      detail.className = "history-detail";
      detail.textContent = `${PRODUCT.name} · Size ${order.size} · Quantity ${order.quantity} · ${order.alias} · Layout ${order.layout} · ${new Date(order.createdAt).toLocaleString()}`;
      li.append(title, detail);
      list.append(li);
    }
  } catch {
    historyStatus.textContent =
      "Saved history cannot be read. Allow browser storage or clear unreadable demo history to try again. No existing data has been overwritten.";
  }
}

function showErrors(errors) {
  for (const name of ["size", "quantity", "alias"]) {
    const message = document.querySelector(`#${name}-error`);
    message.textContent = errors[name] || "";
    message.hidden = !errors[name];
    form.querySelectorAll(`[name="${name}"]`).forEach((field) => {
      if (errors[name]) field.setAttribute("aria-invalid", "true");
      else field.removeAttribute("aria-invalid");
    });
  }
}

form.addEventListener("input", () => {
  const data = input();
  total.textContent = validateOrder(data).quantity
    ? "—"
    : money(Number(data.quantity) * PRODUCT.priceCents);
  const errors = validationStarted ? validateOrder(data) : {};
  showErrors(errors);
  status.textContent = Object.keys(errors).length
    ? "Check the highlighted fields. No demo order was saved."
    : "";
  if (submitted) {
    submitted = false;
    submit.disabled = false;
    confirmation.hidden = true;
  }
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (submitted) return;
  const data = input();
  const errors = validateOrder(data);
  validationStarted = true;
  showErrors(errors);
  if (Object.keys(errors).length) {
    status.textContent =
      "Check the highlighted fields. No demo order was saved.";
    form.querySelector(`[name="${Object.keys(errors)[0]}"]`).focus();
    return;
  }
  try {
    const order = saveOrder(window.localStorage, data, layout);
    submitted = true;
    submit.disabled = true;
    status.textContent = "";
    document.querySelector("#confirmation-detail").textContent =
      `${order.reference} · Total ${money(order.totalCents)} · Size ${order.size} · Quantity ${order.quantity}`;
    confirmation.hidden = false;
    renderHistory();
    confirmation.focus();
  } catch (error) {
    status.textContent =
      error.message.startsWith("Saved demo") ||
      error.message.startsWith("Demo history")
        ? error.message
        : "Could not save your demo order. Allow browser storage and try again. No order is confirmed.";
  }
});

document.querySelector("#another-order").addEventListener("click", () => {
  form.reset();
  validationStarted = false;
  submitted = false;
  submit.disabled = false;
  confirmation.hidden = true;
  total.textContent = money(PRODUCT.priceCents);
  showErrors({});
  status.textContent = "";
  form.querySelector('[name="size"]').focus();
});
const clearPrompt = document.querySelector("#clear-prompt");
document.querySelector("#clear-history").addEventListener("click", () => {
  clearPrompt.hidden = false;
  document.querySelector("#confirm-clear").focus();
});
document.querySelector("#cancel-clear").addEventListener("click", () => {
  clearPrompt.hidden = true;
  document.querySelector("#clear-history").focus();
});
document.querySelector("#confirm-clear").addEventListener("click", () => {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
    confirmation.hidden = true;
    clearPrompt.hidden = true;
    submitted = false;
    submit.disabled = false;
    renderHistory();
    document.querySelector("#clear-history").focus();
  } catch {
    historyStatus.textContent =
      "History could not be cleared. Browser storage is unavailable.";
  }
});
window.addEventListener("storage", (event) => {
  if (event.key === STORAGE_KEY || event.key === null) renderHistory();
});
renderHistory();
