import { describe, expect, it } from 'vitest'

import { MAP_JACK, MAP_ROUTE, MAP_SOCKETS } from './map-layout'
import { BOARD_STUBS } from './map-stubs'
import { MAP_TRACES } from './map-wires'

describe('map board layout', () => {
  it('places every perk, socket, trace and stub exactly as before', () => {
    expect({
      route: MAP_ROUTE.map(({ id, x, y, code, side, lane }) => ({ id, x, y, code, side, lane })),
      sockets: MAP_SOCKETS,
      jack: MAP_JACK,
      traces: MAP_TRACES,
      stubs: BOARD_STUBS,
    }).toMatchSnapshot()
  })
})
