import { Hono } from 'hono'

const app = new Hono()

app.get('/', (c) => {
  return c.text('Hello Hono!')
})

// will be home off all the route
// src/auth
// src/nano
// src/habit
// src/budget
// src/markie
// src/inspire
// src/common

export default app
