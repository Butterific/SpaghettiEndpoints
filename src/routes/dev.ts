import { Hono } from 'hono'

const dev = new Hono()

dev.get('/excuse', (c) => {
  return c.json({ excuse: 'my dog ate my homework' })
})

export default dev
