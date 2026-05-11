# stimw blog

Personal blog at [www.stimw.com](https://www.stimw.com/), built with Astro.

## Stack

- [Astro 6](https://astro.build) — static site generator
- [Tailwind CSS v4](https://tailwindcss.com)
- [Pagefind](https://pagefind.app) — static client-side search
- [Biome](https://biomejs.dev) + [Prettier](https://prettier.io) — lint & format
- [Bun](https://bun.sh) — package manager / runtime

## Credits

### Dino logo

The animated pixel dinosaur in the header is from
**[DinoCharacters](https://arks.itch.io/dino-characters)** by
**[@ArksDigital](https://twitter.com/ArksDigital)**. Please tag the artist if
you reuse the sprite.

### Template

Built on top of
[Astro Theme Cactus](https://github.com/chrismwilliams/astro-theme-cactus) by
[Chris Williams](https://github.com/chrismwilliams) (MIT). The original theme
has been heavily modified — see [`USAGE.md`](./USAGE.md) for what this fork
does differently.

## Commands

```bash
bun install      # install deps
bun dev          # dev server at localhost:3000
bun run build    # static build to ./dist (also runs pagefind)
bun run preview  # preview the production build locally
bun run lint     # biome auto-fix
bun run format   # prettier
```

## License

MIT — inherited from the upstream Cactus template. See [`LICENSE`](./LICENSE).
