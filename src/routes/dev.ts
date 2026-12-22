import { Hono } from 'hono'

const dev = new Hono()

dev.get('/excuse', (c) => {
    return c.text('my dog ate my homework')
})
dev.get('/excuse/json', (c) => {
  return c.json({ excuse: 'my dog ate my homework' })
})
dev.get('/motivation', (c) => {
    return c.text('idk why u here')
})
dev.get('/motivation/json', (c) => {
  return c.json({ motivation: 'idk why u here' })
})

export default dev
