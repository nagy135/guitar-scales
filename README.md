# Guitar scales

A full-page guitar fretboard built with Vite and React. Select a note, major or
minor pentatonic scale, or full major/natural minor scale. Every position appears
across a single neck, with filled blue markers for the root.

**Live:** https://guitar.infiniter.tech

## Development

Requires Node.js 24 or later.

```sh
npm ci
npm run dev
npm test
npm run build
```

- Standard tuning: E2, A2, D3, G3, B3, E4, with high E at the top.
- 14 frets by default, including open strings. Expand to 24 frets and collapse
  back with one button; both views fill the same width, with narrower frets
  and smaller note markers when expanded.
- Sharp and flat key names, with diatonic scale spelling.
- Note or interval labels. Root notes remain visually distinct.
- Click a scale note to find it everywhere, or a fretboard marker to highlight
  that position. Hover for its string, fret and octave. Markers also support
  Enter and Space.
- Each major and minor key has separate YouTube backing tracks at 70, 80, 90
  and 100 BPM. D♭ major also has 120 BPM, F♯ major has 71 BPM and D minor
  has 87 BPM. Choose a tempo above the player, then press play to loop it.
  Changing the root or switching between major and minor resets the tempo
  to 70 BPM. Full and pentatonic scales share tracks, as do equivalent sharp
  and flat spellings. Each track credits its creator and links to YouTube.
- Type a key such as `Gm`, `F# major` or `B♭ minor` and press Enter.
- The URL preserves the selected key, mode and neck length for sharing.
- The entire neck fits the available width; note labels shrink on small screens.
- No accounts, backend, analytics, or runtime API dependencies. Fonts are bundled.
  Embedded backing tracks require access to YouTube; metadata is bundled locally.

## Production on nixpi

The public GitHub repository is the source of truth. After committing to `main`:

```sh
npm run deploy
```

Deployment pushes `main`, pulls the published commit into
`/home/infiniter/services/guitar-scales`, then installs, tests and builds **on
nixpi**. The static build is copied into
`/var/www/guitar/releases/<commit>-<timestamp>` and the `current` symlink is
switched atomically. Previous releases remain available for rollback.

Nginx serves `/var/www/guitar/current`; Vite is not a production server.
The NixOS configuration in `nagy135/nix-server` declares the Nginx virtual host,
ACME certificate, Websupport DNS record and release directory ownership. Rebuild
with `nixos-rebuild switch --flake /etc/nixos#nixpi` after pulling infrastructure
changes on nixpi. Start `websupport-ddns.service` to publish DNS, then retry
`acme-order-renew-guitar.infiniter.tech.service` after DNS propagates if needed.
