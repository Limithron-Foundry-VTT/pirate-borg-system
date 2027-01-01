import { PBDataModel, bool, html, ids, num, obj, str } from "./fields.js";

const actionMacro = () => ({ actionMacro: str(), actionMacroLabel: str() });
const startingBonus = () => ({ startingBonusItems: str(), startingBonusRolls: str() });

class EquipmentData extends PBDataModel {
  static defineSchema() {
    return {
      description: html(),
      containerSpace: num(1),
      carryWeight: num(1),
      equipped: bool(),
      carried: bool(true),
      price: num(0),
      quantity: num(1),
      ...actionMacro(),
    };
  }
}

class WeaponData extends EquipmentData {
  static defineSchema() {
    return {
      ...super.defineSchema(),
      damageDie: str("1d1"),
      critOn: num(20),
      critExtraDamage: str(),
      handed: num(1),
      fumbleOn: num(1),
      usesAmmo: bool(),
      useAmmoDamage: bool(),
      ammoId: str(),
      weaponType: str("melee"),
      isGunpowderWeapon: bool(),
      needsReloading: bool(),
      reloadTime: num(1),
      loadingCount: num(0),
    };
  }
}

class MiscData extends EquipmentData {
  static defineSchema() {
    return { ...super.defineSchema(), consumable: bool() };
  }
}

class AmmoData extends EquipmentData {
  static defineSchema() {
    return { ...super.defineSchema(), damageDie: str() };
  }
}

class ContainerData extends EquipmentData {
  static defineSchema() {
    return { ...super.defineSchema(), capacity: num(1), items: ids() };
  }
}

class ArmorData extends EquipmentData {
  static defineSchema() {
    return { ...super.defineSchema(), tier: obj({ min: num(0), max: num(1), value: num(1) }) };
  }
}

class HatData extends EquipmentData {
  static defineSchema() {
    return { ...super.defineSchema(), reduceDamage: bool(), ruleText: str() };
  }
}

class InvokableData extends EquipmentData {
  static defineSchema() {
    return { ...super.defineSchema(), invokableType: str(), isEquipment: bool(true), maxQuantity: num(1) };
  }
}

class ShantyData extends PBDataModel {
  static defineSchema() {
    return { description: html(), ...actionMacro() };
  }
}

class BackgroundData extends PBDataModel {
  static defineSchema() {
    return { description: html(), startingGold: str("2d6 * 10"), quantity: num(1), ...startingBonus() };
  }
}

class FeatureData extends PBDataModel {
  static defineSchema() {
    return {
      description: html(),
      featureType: str(),
      maxQuantity: num(1),
      quantity: num(1),
      ...actionMacro(),
      ...startingBonus(),
      flavorText: str(),
    };
  }
}

class ClassData extends PBDataModel {
  static defineSchema() {
    return {
      description: html(),
      flavorText: str(),
      luckDie: str("1d2"),
      startingArmorTableFormula: str("1d10"),
      startingWeaponTableFormula: str("1d10"),
      startingHatTableFormula: str("1d12"),
      startingAbilityScoreFormula: str("3d6"),
      // Strings: classes store signed values such as "+1".
      startingAgilityBonus: str("0"),
      startingPresenceBonus: str("0"),
      startingStrengthBonus: str("0"),
      startingToughnessBonus: str("0"),
      startingSpiritBonus: str("0"),
      startingHitPoints: str("1d10"),
      startingItems: str(null),
      startingRolls: str(null),
      rollBaseTables: bool(true),
      startingBaseTables: str(null),
      startingMacro: str(null),
      gettingBetterRolls: str(null),
      gettingBetterMacro: str(null),
      useExtraResource: bool(),
      extraResourceNameSingular: str(null),
      extraResourceNamePlural: str(null),
      extraResourceFormula: str(null),
      extraResourceFormulaLabel: str(null),
      extraResourceTestFormula: str(null),
      extraResourceTestFormulaLabel: str(null),
      requireBaseClass: bool(),
      isBaseClass: bool(),
      characterGeneratorMacro: str(),
    };
  }
}

class CargoData extends PBDataModel {
  static defineSchema() {
    // A string: cargo values can be formulas such as "2d6".
    return { description: html(), value: str("0") };
  }
}

export const itemDataModels = {
  weapon: WeaponData,
  misc: MiscData,
  ammo: AmmoData,
  container: ContainerData,
  armor: ArmorData,
  hat: HatData,
  invokable: InvokableData,
  background: BackgroundData,
  feature: FeatureData,
  class: ClassData,
  cargo: CargoData,
  shanty: ShantyData,
  grog: EquipmentData,
};
