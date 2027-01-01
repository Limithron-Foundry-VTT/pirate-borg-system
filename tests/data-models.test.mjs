import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

class Field {}
class SchemaField extends Field {
  constructor(fields) {
    super();
    this.fields = fields;
  }
}
class TypeDataModel {
  toObject() {
    return { quantity: this.quantity };
  }
}
globalThis.foundry = {
  abstract: { TypeDataModel },
  data: { fields: { ArrayField: Field, BooleanField: Field, HTMLField: Field, NumberField: Field, SchemaField, StringField: Field } },
  utils: { deepClone: structuredClone },
};
const { actorDataModels } = await import("../module/models/actor-models.js");
const { itemDataModels } = await import("../module/models/item-models.js");
const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

test("system.json declares exactly the types that have a data model", () => {
  const { Actor, Item } = JSON.parse(read("system.json")).documentTypes;
  assert.deepEqual(Object.keys(Actor).sort(), Object.keys(actorDataModels).sort());
  assert.deepEqual(Object.keys(Item).sort(), Object.keys(itemDataModels).sort());
});

test("every sheet input is in the schema, otherwise its value is silently dropped", () => {
  const sheets = [
    ...Object.entries(actorDataModels).map(([type, model]) => [`templates/actor/${type}-sheet.html`, model]),
    ["templates/actor/vehicle-edit-sheet.html", actorDataModels.vehicle],
    ...Object.entries(itemDataModels).map(([type, model]) => [`templates/item/${type}-sheet.html`, model]),
  ].filter(([path]) => existsSync(new URL(`../${path}`, import.meta.url)));
  assert.ok(sheets.length > 15);
  for (const [path, model] of sheets) {
    for (const [, name] of read(path).matchAll(/name="system\.([\w.]+)"/g)) {
      let field = new SchemaField(model.defineSchema());
      for (const key of name.split(".")) field = field?.fields?.[key];
      assert.ok(field, `${path}: ${name}`);
    }
  }
});

test("toObject(false) keeps derived values, toObject() does not", () => {
  const data = Object.assign(new itemDataModels.misc(), { quantity: 2, equippable: true });
  assert.deepEqual(data.toObject(false), { quantity: 2, equippable: true });
  assert.deepEqual(data.toObject(), { quantity: 2 });
});
