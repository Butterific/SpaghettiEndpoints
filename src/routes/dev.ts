import { Hono } from 'hono'

const dev = new Hono()

dev.get('/excuse', (c) => {
    return c.text('my dog ate my homework')
})
dev.get('/excuse/json', (c) => {
  return c.json({ excuse: 'my dog ate my homework' })
})

export default dev
