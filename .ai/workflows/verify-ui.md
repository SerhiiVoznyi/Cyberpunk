# Verify UI

Run after any change to spreads, sheets, chrome, styles or effects (steps 1–8), to the landing page (steps 1, 9, 10), or to routing (steps 1, 10). The artbook lives under `/cyberpunk`, so every artbook URL below carries that prefix.

1. **Static checks.** `npm run lint` (zero warnings), `npm run build`, and `npx prettier --check --end-of-line auto "src/**/*.{ts,tsx}"`.
2. **Spread view at 1280×720.** For every affected spread, confirm that:
   - nothing overlaps the back-to-map pill;
   - front sheet content fits or scrolls;
   - spines are legible;
   - text over art has a backing panel.
3. **Interactions.**
   - Clicking each visible spine strip promotes that sheet (check with `elementFromPoint` if a click seems dead).
   - Arrow keys, `+` / `-`, `M` and Escape behave as expected.
   - Page turns run in both directions.
   - Zoom and drag-pan work, and a pan does not trigger a click.
   - Scroll past the end of a long sheet advances one sheet per gesture.
4. **Accessibility.**
   - Exactly one `h1`, and it receives focus after a turn.
   - The live region announces "Spread N of M: Label".
   - Every control has an accessible name.
   - Decorative layers are `aria-hidden`.
5. **Languages.** Repeat the checks under `/uk` and `/pl`: longer words must not overflow the header, sheet titles, map tiles or the toolbar (601 to 1100px is tightest). Both switches keep the page, query and hash.
6. **Single view.** Check a near-square window (for example 820×760): titles stay clear of the pill, the stack fits, and the toolbar does not overflow.
6. **Phone view.** Emulate an iPhone 12 Pro Max (428×926, DPR 3, `mobile: true`, touch on) and walk every route, then repeat at 360×740.
   - The front sheet body is full width, and nothing overflows sideways (`scrollWidth` equals the viewport width).
   - The title row clears both fixed buttons.
   - Tapping each tab promotes its sheet. Check with `elementFromPoint` at the tab's centre, because the spine button covers the whole sheet, so ref-based clicks aim at the hidden middle.
   - A sideways touch swipe moves exactly one sheet, and a vertical drag moves none.
   - The navigation drawer opens and closes by button, Escape and backdrop. Every website-map link and the counter navigate and close it, and the `h1` takes focus after the turn.
   - The disclaimer button opens its panel.
   - Read mode has no horizontal overflow.
7. **Reduced modes.**
   - With `prefers-reduced-motion: reduce` emulated, the turn collapses to a short fade and parallax is off.
   - With the power (FX) toggle on, grain, glitch, blur and tilt are off.
8. **Clean up.** Clear `sv:*` localStorage keys and any device emulation you set, and remove temporary test files (for example test audio).
9. **Landing page (`/`).**
   - Check every preset in the Appearance popup (System with each system preference, Light, Dark, Cyberpunk 2077) at 1280×720, 375 and 360 wide. Also check Custom with extreme picks (white, black, mid-grey, all three colours the same). Reload after each choice: there must be no flash of another theme. A custom theme must survive a reload but not a new browser session. A stored `landing-theme` of `serpent` must open Cyberpunk.
   - Text and layout: try each text size, heading and body font, line spacing and corner style (read the computed root `font-size`, `font-family`, body `line-height` and `--landing-radius`), in Cyberpunk and one other theme. "Theme default" names the right font per theme. Settings survive a reload with no jump, and to test the pre-paint script, remove the `data-landing-*` attributes and run the inline script again. Reduce motion must stop the parallax, the accent pulse, the twinkle, the satellites and shooting stars, and smooth scrolling.
   - The header pill shows the active theme's dots and short name, fits the header at 360, 768 and 1024 wide, and keyboard focus returns to it when the popup closes. With `landing-theme-hint` cleared, the callout appears once after about 4 seconds (docked at the bottom below 640px, clear of the `h1`); "Try it" opens the popup; Dismiss, Escape or opening the popup retire it, also after a reload.
   - The popup works by keyboard: Tab reaches the checked theme, arrow keys change it, Escape closes the popup and focus returns to the Appearance button.
   - Text over the hero image is measured against the bare background: hide the text (keep the layout) and the stars, capture, and take the worst pixel inside each text box; with the stars shown, the 1st-percentile pixel must pass too. Check each breakpoint's image (390, 1024, 1440, 1920) in Light, Cyberpunk 2077 and an extreme Custom theme. Recheck after changing an image, the scrim or a palette.
   - The hero loads only its breakpoint's image (`currentSrc`). The star layers shift by depth on scroll and lean from a dispatched `pointermove` (read the computed `translate` of `.hero-sky__layer`), the text (`.hero__inner`) and mountains (`.hero__photo`) stay put, and reduced motion leaves everything still.
   - Services: on load the first card is selected and its panel shows; a second click on the open card keeps it open; switching cards cross-fades and zooms the scene, glides the bar and notch (read the tablist pseudo-elements' computed `left` mid-transition) and slides the text in from the side moved toward. Each card tab is named by its title; ArrowLeft/Right (Up/Down below 768px), Home and End only move focus, and Enter or Space opens the card; the open panel is in the tab order with an inset focus ring; only the active panel is in the accessibility tree (`Accessibility.getFullAXTree`; `browser_snapshot` also lists hidden panels). Measure text over each scene the way the hero is measured, at 390, 768 and 1440 in Light, Cyberpunk 2077 and a light custom band. The three scenes load lazily only near the section.
   - Home sections: every `/#<id>` (`hero`, `track-record`, `work`, `services`, `approach`, `writing`, `contact`) scrolls to its section and leaves `document.activeElement` on its `[data-section-heading]`. Section scenes load lazily; `data-inview` starts `false` below the fold and flips to `true` on scroll; the Track record count-up ends exactly on the `IMPACT` values (read the `aria-hidden` spans) and the visually hidden spans always hold them; under reduced motion no `data-inview` is set, the values are real from the start, the Approach line is drawn and the Contact beam is still. The services cards' sheen plays only on the first entrance. Measure text over the Track record, Contact and Selected work scenes like the hero, at 390, 768, 1024 and 1440 in Light, Dark and Cyberpunk 2077. After touching `_section-texture.sass`, compare a `#work` capture with one from before.
   - No horizontal overflow; text contrast at least 4.5:1, measured in each theme separately; one `h1`; every control has an accessible name; targets at least 44×44px; Tab order follows the visual order with a visible focus outline.
   - Under `prefers-reduced-motion: reduce`, and with the popup's Reduce motion, the hero entrance and hover motion are off.
   - Walk sections 1–3 and 5–7 of the skill's [`quick-reference.md`](../skills/ui-ux-pro-max/references/quick-reference.md) (`pro-rules.md` is for native apps).
   - Cyberpunk is untouched: `git diff --stat -- src/apps/cyberpunk` shows nothing from this change, and if shared code changed, the affected `/cyberpunk` routes look and behave as before ([app scope](../rules/app-scope.md)).
10. **Routing, against `npm start` with reloads.**
    - `/profile` → `/cyberpunk/profile`; `/games/<slug>` → `/cyberpunk/experience/games/<slug>`; `/Cyberpunk/blog` → `/cyberpunk/blog`; `/home` → `/`; `/blog/<slug>/read` → `/blog/<slug>` on the landing blog; an unknown path shows the landing not-found page, and an unknown post slug the "Post not found" page.
    - Landing blog: "Load more" adds 12 and disappears at the end; a tag chip filters, `/blog?tag=<key>` deep-links, and Back undoes the filter; a post page links its tags, its newer/older posts, related posts and its artbook twin.
    - Read mode links on journal cards and articles open `/cyberpunk/blog/<slug>/read`; the "Main site" link in the toolbar and phone drawer opens `/`; Back and Forward work across the two apps.
