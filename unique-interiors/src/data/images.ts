
const image = (name: string) => `${import.meta.env.BASE_URL}images/${name}`;

export const IMAGES = {
  hero: image("tv-feature.jpg"),
  introMain: image("green-salon.jpg"),
  introDetail: image("sage-wardrobe.jpg"),
  serviceResidential: image("white-tv-unit.jpg"),
  serviceKitchens: image("wood-tv-unit.jpg"),
  serviceBedrooms: image("sage-wardrobe.jpg"),
  serviceLiving: image("marble-tv-wall.jpg"),
  serviceCommercial: image("pink-bridal-studio.jpg"),
  serviceOffices: image("white-tv-unit.jpg"),
  serviceSalons: image("green-salon.jpg"),
  serviceCeiling: image("tv-feature.jpg"),
  prMendonsa: image("tv-feature.jpg"),
  prGoldleaf: image("green-salon.jpg"),
  prSageOak: image("sage-wardrobe.jpg"),
  prCedar: image("wood-tv-unit.jpg"),
  prEmerald: image("marble-tv-wall.jpg"),
  prRailway: image("pink-bridal-studio.jpg"),
  prIvory: image("white-tv-unit.jpg"),
  prMoonlit: image("tv-feature.jpg"),
  prDusk: image("marble-tv-wall.jpg"),
} as const;
