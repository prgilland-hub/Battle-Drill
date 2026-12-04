/* Death Guard detachment synergies, used to seed and steer list evolution (tools/incursion/synevo.js).
   For each detachment: what its rule, Stratagems and enhancements reward, which datasheets and enhancements that points to
   (want = weight when the generator or a mutation picks a datasheet; 1 = neutral), and a few hand-built seed lists
   (seedUnits: n = datasheet, max = full size, lead = index of the seed unit it leads, enh = enhancement, wl = Warlord).
   The generator fills the rest of the 1000 pts with weighted random picks and random legal wargear. */
module.exports = {
  'Virulent Vectorium': {
    id: 'det-death-guard-virulent-vectorium',
    why: [
      'Worldblight: holding objectives secures them and Afflicts enemies on them -> durable objective holders (Plague Marines, Poxwalkers led by a Character).',
      'Creeping Blight: re-roll hits and wounds for Infantry shooting Afflicted units -> Plague Marines with special guns.',
      'Overwhelming Generosity: re-roll random Attacks -> blast / D6-shot guns (plague belchers, blight launchers, Plagueburst Crawler, heavy blight launcher).',
      'Putrid Detonation: Deadly Demise always goes off and Afflicts -> Vehicles and Monsters (Predators, Helbrutes, Land Raider, Bloat-drones).',
      'Disgustingly Resilient: -1 Damage -> multi-wound models (vehicles, Daemon Prince, Terminators).',
      'Enhancements: Arch Contaminator (re-roll wounds on an objective) on a Plague Marines leader; Revolting Regeneration (FNP 5+) on a Daemon Prince.'
    ],
    want: { 'Plague Marines': 3, 'Chaos Predator Destructor': 2.5, 'Chaos Predator Annihilator': 1.5, 'Helbrute': 2.5, 'Plagueburst Crawler': 1.5, 'Lord of Virulence': 2, 'Lord of Poxes': 1.5, 'Chaos Land Raider': 1.5, 'Myphitic Blight-hauler': 1.5, 'Deathshroud Terminators': .4, 'Blightlord Terminators': .5, 'Poxwalkers': .5 },
    enh: ['Arch Contaminator', 'Revolting Regeneration'],
    seeds: [
      { name: 'infantry on objectives + guns', fd: 'take and hold', seedUnits: [{ n: 'Lord of Poxes', lead: 1, enh: 'Arch Contaminator', wl: true }, { n: 'Plague Marines', max: true }, { n: 'Plague Marines' }, { n: 'Chaos Predator Destructor' }, { n: 'Helbrute' }] },
      { name: 'Deadly Demise park', seedUnits: [{ n: 'Lord of Virulence', wl: true }, { n: 'Chaos Predator Destructor' }, { n: 'Chaos Predator Annihilator' }, { n: 'Helbrute' }, { n: 'Helbrute' }, { n: 'Plague Marines' }] },
      { name: 'Daemon Prince + Plague Marines + Predators', seedUnits: [{ n: 'Daemon Prince of Nurgle', enh: 'Revolting Regeneration', wl: true }, { n: 'Plague Marines' }, { n: 'Plague Marines' }, { n: 'Chaos Predator Destructor' }, { n: 'Chaos Predator Destructor' }] },
      { name: 'random-Attacks guns (Generosity)', seedUnits: [{ n: 'Lord of Virulence', wl: true }, { n: 'Plagueburst Crawler' }, { n: 'Foetid Bloat-drone with Heavy Blight Launcher' }, { n: 'Plague Marines', max: true }, { n: 'Helbrute' }] }
    ]
  },
  "Mortarion's Hammer": {
    id: 'det-death-guard-mortarions-hammer',
    why: [
      'Miasmic Bombardment: Afflict a far-away enemy each round -> long-range guns benefit.',
      'Drawn to Despair: re-roll hits against units in the enemy deployment zone -> long-range shooting from home.',
      'Vehicle Stratagems (Blighted Land, Relentless Grind, Stinking Mire, Font of Filth, Eyestinger Storm) -> as many Vehicles as possible.',
      'Tendrilous Emissions: Lord of Virulence near Vehicles gives them re-roll wound 1s and itself Lone Operative.',
      'Eye of Affliction: ignores cover against Afflicted units.'
    ],
    want: { 'Chaos Land Raider': 3, 'Defiler': 2.5, 'Helbrute': 2.5, 'Chaos Predator Destructor': 2, 'Chaos Predator Annihilator': 2, 'Myphitic Blight-hauler': 1.5, 'Lord of Virulence': 2.5, 'Plagueburst Crawler': 1, 'Foetid Bloat-drone with Heavy Blight Launcher': 1.5, 'Deathshroud Terminators': .4, 'Plague Marines': .6, 'Poxwalkers': .5 },
    enh: ['Tendrilous Emissions', 'Eye of Affliction'],
    seeds: [
      { name: 'Land Raiders + Lord of Virulence', seedUnits: [{ n: 'Lord of Virulence', enh: 'Tendrilous Emissions', wl: true }, { n: 'Chaos Land Raider' }, { n: 'Chaos Land Raider' }, { n: 'Helbrute' }] },
      { name: 'Defiler + Helbrutes', seedUnits: [{ n: 'Lord of Virulence', enh: 'Tendrilous Emissions', wl: true }, { n: 'Defiler' }, { n: 'Helbrute' }, { n: 'Helbrute' }, { n: 'Chaos Predator Destructor' }] },
      { name: 'gunline (Annihilators + Destructors)', seedUnits: [{ n: 'Lord of Virulence', enh: 'Eye of Affliction', wl: true }, { n: 'Chaos Predator Annihilator' }, { n: 'Chaos Predator Annihilator' }, { n: 'Chaos Predator Destructor' }, { n: 'Chaos Predator Destructor' }] },
      { name: 'Land Raider + Defiler', seedUnits: [{ n: 'Lord of Virulence', enh: 'Tendrilous Emissions', wl: true }, { n: 'Chaos Land Raider' }, { n: 'Defiler' }, { n: 'Myphitic Blight-hauler' }] }
    ]
  },
  'Flyblown Host': {
    id: 'det-death-guard-flyblown-host',
    why: [
      'Verminous Haze: two Plague Marines units get Infiltrators -> early objective grabs.',
      'Droning Horror / Eye of the Swarm: Plague Marines shooting re-rolls and shooting while engaged -> Plague Marines with special guns.',
      'Nauseating Paroxysms: battle-shock an enemy engaged with Plague Marines.',
      'Insectile Murmuration and Plagueveil are Upgrades for a Plague Marines unit itself (not a Character).'
    ],
    want: { 'Plague Marines': 4, 'Lord of Poxes': 2, 'Plague Surgeon': 1.5, 'Biologus Putrifier': 1.5, 'Foul Blightspawn': 1.5, 'Myphitic Blight-hauler': 1.5, 'Chaos Predator Destructor': 1.5, 'Blightlord Terminators': .5, 'Deathshroud Terminators': .5, 'Poxwalkers': .5 },
    enh: ['Insectile Murmuration', 'Plagueveil'],
    seeds: [
      { name: 'two led Plague Marines squads', seedUnits: [{ n: 'Lord of Poxes', lead: 1, wl: true }, { n: 'Plague Marines', max: true, enh: 'Insectile Murmuration' }, { n: 'Plague Surgeon', lead: 3 }, { n: 'Plague Marines', max: true, enh: 'Plagueveil' }] },
      { name: 'three Plague Marines squads + armour', seedUnits: [{ n: 'Lord of Poxes', lead: 1, wl: true }, { n: 'Plague Marines' }, { n: 'Plague Marines' }, { n: 'Plague Marines' }, { n: 'Chaos Predator Destructor' }, { n: 'Myphitic Blight-hauler' }] },
      { name: 'Daemon Prince + Plague Marines', seedUnits: [{ n: 'Daemon Prince of Nurgle', wl: true }, { n: 'Plague Marines', max: true }, { n: 'Foul Blightspawn', lead: 1 }, { n: 'Plague Marines' }, { n: 'Myphitic Blight-hauler' }] }
    ]
  }
};
