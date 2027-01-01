import { PBDataModel, html, ids, num, obj, str } from "./fields.js";

const abilities = (...names) => obj(Object.fromEntries(names.map((name) => [name, obj({ value: num(0) })])));
const range = (min, max, value) => obj({ min: num(min), max: num(max), value: num(value) });
const hp = () => obj({ max: num(1), value: num(1) });

class CharacterData extends PBDataModel {
  static defineSchema() {
    return {
      description: html(),
      silver: num(0),
      baseClass: str(),
      abilities: abilities("agility", "presence", "strength", "toughness", "spirit"),
      attributes: obj({
        hp: hp(),
        luck: obj({ value: num(1), modifier: num(0), die: str(), dieSizeModifier: num(0) }),
        rituals: range(0, 0, 0),
        extraResource: range(0, 0, 0),
        carryingModifier: obj({ value: num(8) }),
        speed: range(0, 6, 6),
        combat: obj({
          attackModifier: num(0),
          defenseModifier: num(0),
          initiativeModifier: num(0),
          damageModifier: num(0),
          armorTierModifier: num(0),
          speedModifier: num(0),
          luckDieModifier: num(0),
          drModifier: num(0),
          critOn: num(20),
          defenseCritOn: num(20),
          fumbleOn: num(1),
          defenseFumbleOn: num(1),
        }),
        grog: obj({ drinks: num(0), hoursRemaining: num(0) }),
      }),
    };
  }
}

class ContainerData extends PBDataModel {
  static defineSchema() {
    return {
      description: html(),
      silver: num(0),
      capacity: obj({ max: num(0), value: num(0) }),
      price: num(0),
    };
  }
}

class CreatureData extends PBDataModel {
  static defineSchema() {
    return {
      description: html(),
      special: str(),
      attributes: obj({
        hp: hp(),
        speed: range(0, 6, 6),
        armor: obj({ formula: str("0"), description: str() }),
        attack: obj({ formula: str("1d2"), description: str() }),
        morale: num(7),
      }),
    };
  }
}

class VehicleData extends PBDataModel {
  static defineSchema() {
    const cannons = () => obj({ die: str(), quantity: num(0), warning: str() });
    return {
      description: html(),
      special: str(),
      captain: str(),
      crews: ids(),
      abilities: abilities("agility", "skill"),
      attributes: obj({
        hp: hp(),
        speed: obj({ max: num(0), value: num(1) }),
        cargo: obj({ max: num(0), value: num(0) }),
        crew: range(0, 1, 0),
        hull: range(0, 0, 0),
        shanties: range(0, 0, 0),
      }),
      weapons: obj({ smallArms: cannons(), broadsides: cannons(), ram: obj({ die: str() }) }),
    };
  }
}

export const actorDataModels = {
  character: CharacterData,
  container: ContainerData,
  creature: CreatureData,
  vehicle: VehicleData,
  vehicle_npc: VehicleData,
};
