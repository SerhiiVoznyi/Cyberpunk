const ART = '/assets/art'

/** Spread plates and other raster art. */
export const PLATES = {
  map: `${ART}/map-netrunner.webp`,
  street: `${ART}/city-plate-street.webp`,
  night: `${ART}/city-plate-night.webp`,
  serverHall: `${ART}/server-hall.webp`,
  blackwall: `${ART}/blackwall-wall.webp`,
  arcade: `${ART}/arcade-cabinets.webp`,
  profileFigure: `${ART}/profile-figure.webp`,
} as const

export const SERPENT_DECAL = `${ART}/logo-serpent-s.webp`

export const NETWATCH_LOGO = `${ART}/netwatch-logo.webp`

/** A client project's emblem, drawn at `PROJECT_EMBLEM_SIZE` pixels square. */
export const projectEmblem = (id: string) => `${ART}/projects/${id}.webp`
export const PROJECT_EMBLEM_SIZE = 88

/** A perk icon, as a CSS `url()`; perk art is white line work used as a luminance mask. */
export const perkIconUrl = (icon: string) => `url('${ART}/perks/perk-${icon}.webp')`

export const STICKER_DIR = `${ART}/stickers`

export const AUDIO_DIR = '/assets/audio'
