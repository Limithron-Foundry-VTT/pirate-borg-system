import { test } from "node:test";
import assert from "node:assert/strict";
import { handleModifyTokenAttribute } from "../module/system/token-attribute.js";

globalThis.foundry = { utils: { getProperty: (object, path) => path.split(".").reduce((value, key) => value?.[key], object) } };

const KEY = "system.attributes.hp.value";
const hp = (value, max) => ({ system: { attributes: { hp: { value, max } } } });

/** Returns the HP that gets saved. Foundry's own (unadjusted) result is "foundry". */
const edit = ({ stored, shown = stored, max = 10 }, value, isDelta = true) => {
  const updates = { [KEY]: "foundry" };
  handleModifyTokenAttribute({ attribute: "attributes.hp", value, isDelta, isBar: true }, updates, { ...hp(shown, max), _source: hp(stored, max) });
  return updates[KEY];
};

test("without effects Foundry's result is kept", () => {
  assert.equal(edit({ stored: 5 }, -2), "foundry");
});

test("effect bonuses are not saved", () => {
  assert.equal(edit({ stored: 5, shown: 10 }, -2), 3);
  assert.equal(edit({ stored: 5, shown: 10 }, 8, false), 3);
  assert.equal(edit({ stored: 5, shown: 2 }, 1), 6);
});

test("a bonus above max survives damage", () => {
  assert.equal(edit({ stored: 10, shown: 15 }, -2), 8);
});

test("healing stops at max, and never lowers a value above it", () => {
  assert.equal(edit({ stored: 3, shown: 8 }, 5), 5);
  assert.equal(edit({ stored: 10, shown: 15 }, 5), 10);
});

test("the shown value stops at 0", () => {
  assert.equal(edit({ stored: 5, shown: 10 }, -20), -5);
});

test("plain attributes are adjusted without clamping", () => {
  const updates = { "system.silver": 17 };
  handleModifyTokenAttribute({ attribute: "silver", value: 2, isDelta: true, isBar: false }, updates, {
    system: { silver: 15 },
    _source: { system: { silver: 10 } },
  });
  assert.equal(updates["system.silver"], 12);
});
