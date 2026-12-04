# Embed panel for Perses

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="preview/preview-dark.png">
  <img alt="The PulzrEmbedPanel: a camera player page from another site in a dashboard card, at 16 / 9" src="preview/preview-light.png">
</picture>

`PulzrEmbedPanel` shows one web page from another site in a dashboard card, in a frame: a camera player, a status page, a map.

```yaml
kind: Panel
spec:
  display:
    name: Barn camera
  plugin:
    kind: PulzrEmbedPanel
    spec:
      url: https://camporesearch.com/embed?cam=cam1
      aspectRatio: 16 / 9
```

| Option | Default | Does |
| --- | --- | --- |
| `url` | required | The page. `https://` only, or `http://localhost` while developing; anything else shows "Only https pages can be embedded." |
| `aspectRatio` | fills the card | `16 / 9` or `1.5`: the frame keeps that ratio within the card, centered. |
| `allowFullscreen` | `true` | Lets the page go full screen, autoplay and picture-in-picture. |
| `theme` | `true` | Adds `theme=light` or `theme=dark` to the URL's query, the dashboard's mode, so the page can match it. The frame reloads when the mode changes. |

The frame is sandboxed to scripts, same-origin, popups and presentation (no forms, no navigating the dashboard), sends `strict-origin-when-cross-origin` referrers, loads lazily, and takes the panel's name as its title. Its background is transparent.

The site must allow the dashboard to frame it: its `Content-Security-Policy: frame-ancestors` has to list the dashboard's origin, or the frame stays blank.

## Install

Put the archive (`PulzrEmbedPanel-<version>.tar.gz`, from the releases) in a folder listed in the Perses server's `plugin.archive_paths`, or `npm install @pulzr/perses-embed-panel` to embed it.

## Development

```bash
npm install
npm test
percli plugin test-schemas
npm run build
percli plugin build
```

### Releasing

Set the new version in `package.json` and commit. Write the release notes
in `notes.md`, then tag with them as the tag's message and push it:

```bash
git tag -a v0.2.0 --cleanup=whitespace -F notes.md && git push origin v0.2.0
```

The tag's message is the GitHub release's notes; with none, the workflow
falls back to GitHub's generated notes, and fails if those are empty too.

The Release workflow tests and builds, publishes the package to npm with provenance, and attaches the Perses plugin archive and the npm tarball to a GitHub release.

## License

Apache 2.0.
