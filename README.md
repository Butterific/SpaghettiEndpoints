# how to add endpoints
simply create new files in src/routes and itll automatically be added to the app! 
```javascript
import { Hono } from 'hono'

const dev = new Hono()

dev.get('/excuse', (c) => {
    return c.text('my dog ate my homework')
})
dev.get('/excuse/json', (c) => {
  return c.json({ excuse: 'my dog ate my homework' })
})

export default dev

```
```txt
npm install
npm run dev
```

```txt
npm run deploy
```

Bindings are declared in `cloudflare.config.ts`. To generate the `Env` type from it, run:

```txt
npm run typecheck
```

Then pass `Env` as the generic when instantiating `Hono`:

```ts
// src/index.ts
const app = new Hono<{ Bindings: Env }>()
```
