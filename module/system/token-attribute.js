/**
 * Foundry computes token bar edits from the effect-adjusted value and saves the result over the actor's own value.
 * Take the effects' adjustment back out before it is saved.
 *
 * @param {{attribute: String, value: Number, isDelta: Boolean, isBar: Boolean}} change
 * @param {Object} updates the pending actor update, modified in place
 * @param {PBActor} actor
 */
export const handleModifyTokenAttribute = ({ attribute, value, isDelta, isBar }, updates, actor) => {
  const { getProperty } = foundry.utils;
  const key = `system.${attribute}${isBar ? ".value" : ""}`;
  const shown = Number(getProperty(actor, key));
  const adjustment = shown - Number(getProperty(actor._source, key));
  if (!adjustment || !(key in updates)) return;

  let target = isDelta ? shown + value : value;
  if (isBar) {
    const max = getProperty(actor, `system.${attribute}.max`) ?? Infinity;
    // Foundry clamps to max, which would also take away any bonus an effect gives above it.
    const limit = Math.max(max, Math.min(shown, max + adjustment));
    target = Math.max(0, Math.min(target, limit));
  }
  updates[key] = target - adjustment;
};
