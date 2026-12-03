export const PRODUCT = Object.freeze({
  name: "Classic white T-shirt",
  priceCents: 2500,
  sizes: Object.freeze(["S", "M", "L", "XL"]),
});
export const STORAGE_KEY = "iced-t:demo-orders:v1";
export const money = (cents) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(
    cents / 100,
  );

export function validateOrder({ size, quantity, alias }) {
  const errors = {};
  if (!PRODUCT.sizes.includes(size)) errors.size = "Choose S, M, L, or XL.";
  if (!/^(?:[1-9]|10)$/.test(String(quantity))) {
    errors.quantity = "Enter a whole number from 1 to 10.";
  }
  if (typeof alias !== "string" || !alias.trim() || alias.trim().length > 40) {
    errors.alias = "Enter a fictional name, 1–40 characters.";
  }
  return errors;
}

export function readOrders(storage) {
  const raw = storage.getItem(STORAGE_KEY);
  if (raw === null) return [];
  const data = JSON.parse(raw);
  if (
    !Array.isArray(data) ||
    data.length > 100 ||
    data.some(
      (order) =>
        !order ||
        Object.keys(validateOrder(order)).length ||
        typeof order.quantity !== "number" ||
        order.totalCents !== order.quantity * PRODUCT.priceCents ||
        !/^ICED-[A-F0-9]{16}$/.test(order.reference) ||
        !["A", "B"].includes(order.layout) ||
        typeof order.createdAt !== "string" ||
        !Number.isFinite(Date.parse(order.createdAt)),
    )
  )
    throw new Error(
      "Saved demo history is unreadable. Clear demo history to start again.",
    );
  return data;
}

export function saveOrder(storage, input, layout) {
  if (
    Object.keys(validateOrder(input)).length ||
    !["A", "B"].includes(layout)
  ) {
    throw new Error(
      "Correct the highlighted fields before placing a demo order.",
    );
  }
  const orders = readOrders(storage);
  if (orders.length >= 100)
    throw new Error(
      "Demo history is full. Clear it before placing another order.",
    );
  let reference;
  do {
    reference = `ICED-${crypto.randomUUID().replaceAll("-", "").slice(0, 16).toUpperCase()}`;
  } while (orders.some((order) => order.reference === reference));
  const order = {
    reference,
    layout,
    size: input.size,
    quantity: Number(input.quantity),
    alias: input.alias.trim(),
    totalCents: Number(input.quantity) * PRODUCT.priceCents,
    createdAt: new Date().toISOString(),
  };
  // A confirmation is shown only after this write succeeds.
  storage.setItem(STORAGE_KEY, JSON.stringify([order, ...orders]));
  return order;
}
