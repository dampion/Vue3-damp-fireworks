# vue3-damp-fireworks

A lightweight, dependency-free, high-DPI canvas fireworks component for Vue 3.

[Live demo](https://dampion.github.io/Vue3-damp-fireworks/) · [npm](https://www.npmjs.com/package/vue3-damp-fireworks) · [Issues](https://github.com/dampion/Vue3-damp-fireworks/issues)

## Features

- Responsive and high-DPI canvas rendering
- Automatic and pointer-triggered fireworks
- Multiple component instances on the same page
- SSR-safe imports and complete animation cleanup
- Plugin and direct-component APIs
- ESM, CommonJS, browser UMD, and standalone CSS builds

## Install

```bash
pnpm add vue3-damp-fireworks
```

```bash
npm install vue3-damp-fireworks
```

### Direct component import

```vue
<script setup>
import { ref } from 'vue'
import { Fireworks } from 'vue3-damp-fireworks'
import 'vue3-damp-fireworks/style.css'

const fireworks = ref()
</script>

<template>
  <Fireworks ref="fireworks" :duration="10_000">
    <button @click="fireworks?.launch()">Celebrate</button>
  </Fireworks>
</template>
```

### Global registration

```js
import { createApp } from 'vue'
import VueDampFireworks from 'vue3-damp-fireworks'
import 'vue3-damp-fireworks/style.css'
import App from './App.vue'

createApp(App).use(VueDampFireworks).mount('#app')
```

```vue
<template>
  <vue-damp-fireworks :box-height="500" :box-width="800" />
</template>
```

### Browser CDN

```html
<div id="app">
  <vue-damp-fireworks :box-height="500" :box-width="800" />
</div>

<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/vue3-damp-fireworks/dist/vue3-damp-fireworks.css">
<script src="https://unpkg.com/vue@3/dist/vue.global.prod.js"></script>
<script src="https://cdn.jsdelivr.net/npm/vue3-damp-fireworks/dist/vue3-damp-fireworks.global.js"></script>
<script>
  const app = Vue.createApp({})
  app.use(VueDampFireworks.default)
  app.mount('#app')
</script>
```

Pin an exact package version in production CDN URLs for reproducible deployments.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `boxHeight` | `Number` | viewport height | Canvas height in pixels |
| `boxWidth` | `Number` | viewport width | Canvas width in pixels |
| `duration` | `Number` | `0` | Stop automatic launches after this many milliseconds; `0` runs continuously |

The component exposes `launch(x?, y?)` through its template ref. Coordinates are relative to the component. Calling it without coordinates launches from a random horizontal position.

## Development

```bash
pnpm install
pnpm dev
pnpm test
pnpm build:lib
pnpm build:demo
```

`dist/` contains the npm library and `dist-demo/` contains the GitHub Pages site.

## Automated releases

Every pull request and push to `main` runs tests plus library and demo builds. Pushing a semantic version tag such as `v2.0.1` runs the release workflow, verifies that the tag matches `package.json`, publishes the package to npm with provenance, and deploys the demo to GitHub Pages.

One-time repository setup:

1. On npm, open the package settings and add a GitHub Actions trusted publisher for repository `dampion/Vue3-damp-fireworks` and workflow `release.yml`.
2. On GitHub, open **Settings → Pages** and select **GitHub Actions** as the source.
3. Make sure GitHub Actions are allowed to create Pages deployments. No long-lived `NPM_TOKEN` secret is required.

Create a release:

```bash
pnpm version patch
git push origin main --follow-tags
```

Use `minor` or `major` instead of `patch` when appropriate. The npm publication only happens after tests and the production library build pass.

## License

[MIT](./LICENSE)
