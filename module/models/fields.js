const { ArrayField, BooleanField, HTMLField, NumberField, SchemaField, StringField } = foundry.data.fields;

// Lenient on purpose: existing worlds and modules hold nulls and numbers saved as strings.
export const num = (initial) => new NumberField({ initial });
export const str = (initial = "") => new StringField({ initial, nullable: true });
export const bool = (initial = false) => new BooleanField({ initial });
export const html = () => new HTMLField({ initial: "", nullable: true });
export const obj = (fields) => new SchemaField(fields);
export const ids = () => new ArrayField(new StringField());

export class PBDataModel extends foundry.abstract.TypeDataModel {
  /** Sheets read derived values from `toObject(false)`, which otherwise returns only schema fields. */
  toObject(source = true) {
    const data = super.toObject(source);
    if (!source) {
      for (const key of Object.keys(this)) {
        if (!(key in data)) data[key] = foundry.utils.deepClone(this[key]);
      }
    }
    return data;
  }
}
