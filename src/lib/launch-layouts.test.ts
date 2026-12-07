import assert from "node:assert/strict";
import test from "node:test";
import { resolveSectionOrder } from "./launch-layouts";
import { defaultSiteSettings, layoutDefaultOrders, layoutFamilies, layoutPresets, siteSectionIds } from "./website-types";

test("all six presets describe and order each section exactly once", () => {
  assert.equal(layoutFamilies.length, 6);
  const orders = new Set<string>();
  for (const family of layoutFamilies) {
    assert.ok(layoutPresets[family].description.length > 10);
    const order = layoutDefaultOrders[family];
    assert.deepEqual([...order].sort(), [...siteSectionIds].sort());
    assert.equal(orders.has(order.join()), false, family);
    orders.add(order.join());
  }
});

test("legacy saved orders follow the preset and explicit orders override its defaults", () => {
  const preset = { ...defaultSiteSettings, layoutFamily: "Editorial" as const };
  assert.deepEqual(resolveSectionOrder(preset), layoutDefaultOrders.Editorial);
  assert.deepEqual(resolveSectionOrder({ ...preset, sectionOrderMode: "custom" }), layoutDefaultOrders.Classic);
  assert.deepEqual(resolveSectionOrder({ ...preset, sectionOrder: ["contact", "services"] }), ["contact", "services"]);
});
