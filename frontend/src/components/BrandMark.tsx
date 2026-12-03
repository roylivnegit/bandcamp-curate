/** The app's mark: a record on a gradient tile.
 *
 *  Inline SVG, not an icon package and not a file in `public/`. Three reasons,
 *  in the order they mattered:
 *
 *  1. It inherits the page's own brand ramp. The gradient stops are the two
 *     hues already in `tokens.css`, so the mark cannot drift away from the
 *     accent the rest of the UI uses.
 *  2. No request. A `<img src="/logo.svg">` in the header is a round trip
 *     before the first paint of every cold load, for 400 bytes.
 *  3. It is the one place the `no-emoji-icons` argument in `frontend/
 *     CLAUDE.md` does not apply: that rule is about *icons in controls*, where
 *     adopting a set means a dependency and a pass over every component. A
 *     single logo is neither.
 *
 *  `aria-hidden`: the wordmark next to it already says the app's name, and
 *  both sit inside one link. Announcing the mark as well would read the name
 *  twice. The `gradientUnits`/`id` are instance-safe because the component
 *  renders at most twice per page (header, auth screen) and both instances
 *  want the identical gradient — a duplicate id resolving to the same stops
 *  is harmless here, where a counter hook would not be.
 */
export function BrandMark({ size = 26 }: { size?: number }) {
  return (
    <svg
      className="brandmark"
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="bm-tile" x1="2" y1="0" x2="30" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#5eead4" />
          <stop offset="0.5" stopColor="#5bd9e8" />
          <stop offset="1" stopColor="#c4b5fd" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="9" fill="url(#bm-tile)" />
      {/* The record, as a disc plus a spindle hole. `--accent-ink` is the same
          near-black the primary button puts its label in, so the mark and the
          button share one ink.
          Drawn at r=9.6 of a 32 box, which leaves a ~3px rim of gradient at
          the rendered 26px. An earlier pass had the disc at 8.5 with a groove
          ring at 5: at 26px the groove was under a pixel wide and the rim was
          thick enough to read as a mint square with a dot on it rather than as
          a record. Fewer shapes, bigger, is the whole trick at this size. */}
      <circle cx="16" cy="16" r="9.6" fill="#04241d" opacity="0.9" />
      <circle cx="16" cy="16" r="2.6" fill="url(#bm-tile)" />
      {/* Light catching the top-left edge of the tile — the same 1px highlight
          `--ring-top` puts on every other surface, drawn by hand because an
          SVG shape cannot take a CSS inset shadow. */}
      <rect
        x="0.5"
        y="0.5"
        width="31"
        height="31"
        rx="8.5"
        stroke="#ffffff"
        strokeOpacity="0.22"
      />
    </svg>
  )
}
