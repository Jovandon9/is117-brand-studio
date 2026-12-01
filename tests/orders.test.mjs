import test from "node:test";
import assert from "node:assert/strict";
import {
  PRODUCT,
  STORAGE_KEY,
  validateOrder,
  readOrders,
  saveOrder,
} from "../public/order-model.js";
const valid = { size: "M", quantity: "2", alias: "Demo Shopper" };
function storage() {
  const data = new Map();
  return {
    getItem: (key) => data.get(key) ?? null,
    setItem: (key, value) => data.set(key, value),
    removeItem: (key) => data.delete(key),
  };
}
test("size, whole-number quantity and fictional name boundaries", () => {
  for (const size of PRODUCT.sizes)
    for (const quantity of ["1", "10"])
      assert.deepEqual(validateOrder({ ...valid, size, quantity }), {});
  for (const quantity of ["", 0, -1, 1.5, 11, "2x", "1e1"])
    assert.ok(validateOrder({ ...valid, quantity }).quantity);
  assert.ok(validateOrder({ ...valid, size: "XXL" }).size);
  assert.ok(validateOrder({ ...valid, alias: "   " }).alias);
});
test("save preserves reference and integer-cent total across reads and layouts", () => {
  const store = storage();
  const a = saveOrder(store, valid, "A");
  assert.equal(a.totalCents, 5000);
  assert.deepEqual(readOrders(store), [a]);
  const b = saveOrder(store, { ...valid, quantity: "10" }, "B");
  assert.equal(b.totalCents, 25000);
  assert.notEqual(a.reference, b.reference);
  assert.equal(readOrders(store).length, 2);
});
test("invalid input, corrupt history and failed writes cannot produce a saved confirmation", () => {
  const store = storage();
  assert.throws(() => saveOrder(store, { ...valid, quantity: 0 }, "A"));
  assert.deepEqual(readOrders(store), []);
  store.setItem(STORAGE_KEY, "bad json");
  assert.throws(() => saveOrder(store, valid, "A"));
  assert.equal(store.getItem(STORAGE_KEY), "bad json");
  assert.throws(() =>
    saveOrder(
      {
        getItem: () => null,
        setItem: () => {
          throw new Error("quota");
        },
      },
      valid,
      "A",
    ),
  );
});
