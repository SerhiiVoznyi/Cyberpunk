import type { ReactNode } from 'react'

import { APPLICATIONS_SHELF } from '@cyberpunk/content/applications'
import { GAMES_SHELF } from '@cyberpunk/content/games'

import { ArticlePage } from './article/article'
import { CollectionPage } from './collection/collection'
import { CollectionItemPage } from './collection-item/collection-item'
import { ContactPage } from './contact/contact'
import { ExperiencePage } from './experience/experience'
import { GAME_PLAYERS } from './games/game-players'
import { JournalPage } from './journal/journal'
import { MapPage } from './map/map'
import { ProfilePage } from './profile/profile'

/** A spread's page, plus the page of its child routes (`<path>/:slug`) when it has them. */
type SpreadPages = { page: ReactNode; child?: ReactNode }

/** Every spread in `SPREADS` by id; the router mounts each one at its path. */
export const SPREAD_PAGES: Record<string, SpreadPages> = {
  map: { page: <MapPage /> },
  profile: { page: <ProfilePage /> },
  experience: { page: <ExperiencePage /> },
  applications: {
    page: <CollectionPage shelf={APPLICATIONS_SHELF} />,
    child: <CollectionItemPage shelf={APPLICATIONS_SHELF} />,
  },
  games: {
    page: <CollectionPage shelf={GAMES_SHELF} />,
    child: (
      <CollectionItemPage
        shelf={GAMES_SHELF}
        players={GAME_PLAYERS}
      />
    ),
  },
  journal: { page: <JournalPage />, child: <ArticlePage /> },
  contact: { page: <ContactPage /> },
}
