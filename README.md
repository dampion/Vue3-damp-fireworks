# vue3-damp-fireworks
A lightweight, high-DPI canvas fireworks component for Vue 3.
<!-- <p align="center"><img src="/dampion/Vue-damp-fireworks/raw/master/public/fireworks.gif" alt="Vue dampion fireworks"></p> -->

## Contribution Guide

### Installation
#### Vue2
```bash
# install packages
yarn add vue-damp-fireworks
or
npm install vue-damp-fireworks
```

#### Vue 3
```bash
# install packages
pnpm add vue3-damp-fireworks
or
npm install vue3-damp-fireworks
```

### Vue2
```javascript
# global registered in main.js 
import VueFireworks from 'vue-damp-fireworks'
Vue.use(VueFireworks)

# Usage in .vue
<vue-damp-fireworks />
<vue-damp-fireworks :boxHeight="500" :boxWidth="500"/>
<vue-damp-fireworks :boxHeight="500" :boxWidth="500">
    <p>add any element you want</p>
</vue-damp-fireworks>
```

### Vue3
```javascript
# global registered in main.js 
import { createApp } from 'vue'
import App from './App.vue'
import VueFireworks, { Fireworks } from 'vue3-damp-fireworks'
import 'vue3-damp-fireworks/style.css'
createApp(App).use(VueFireworks)

# Usage in .vue
<vue-damp-fireworks />
<vue-damp-fireworks :boxHeight="500" :boxWidth="500"/>
<vue-damp-fireworks :boxHeight="500" :boxWidth="500">
    <p>add any element you want</p>
</vue-damp-fireworks>

<!-- Or import the component directly -->
<Fireworks />
```
Noted:
```javascript
# vite.config.js
resolve: {
  dedupe: [
    'vue'
  ]
},
```
You should add this to your project vite.config.js if you met this problem below
```
TypeError: Cannot read properties of null (reading 'isCE')
```
### Component Props

All parameters are optional and fireworks determines the default value of each prop.

| Prop Name       | vue-damp-fireworks Doc & Description                                                     | Type                   | default |
| :-------------- | :--------------------------------------------------------------------------------------- | :--------------------- | :------ |
| boxHeight       | Canvas height; defaults to the viewport height                                           | `Number`               | viewport |
| boxWidth        | Canvas width; defaults to the viewport width                                             | `Number`               | viewport |
| duration        | Stops automatic launches after this many milliseconds; clicks still work                 | `Number`               | `0` |

The component exposes a `launch(x?, y?)` method through its template ref. It supports multiple instances, cleans up its animation on unmount, and is safe to import during SSR.


## Demo Page
[Click me to watch the fireworks](https://dampion.github.io/Vue3-damp-fireworks/)

<p align="right">
  <a href="https://www.buymeacoffee.com/dampion" target="_blank" rel="noopener noreferrer">
    <img width="200" src="https://cdn.buymeacoffee.com/buttons/v2/default-green.png" alt="Buy Me A Coffee" />
  </a>
</p>
