import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'

import { HeroSky } from './hero-sky'

describe('HeroSky', () => {
  it('draws the same sky on every load', () => {
    expect(renderToStaticMarkup(createElement(HeroSky))).toMatchSnapshot()
  })
})
