import { createRouter, createWebHistory } from 'vue-router'
import main from '@/router/routes/router.main'
import { authMiddleware } from './middleware/auth.middleware'
import { loadLayoutMiddleware } from './middleware/loadLayout.middleware'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  linkActiveClass: 'primary',
  routes: [...main],
})

router.beforeEach(async to => {
  await loadLayoutMiddleware(to)
  const redirect = await authMiddleware(to)
  return redirect ?? true
})

export default router
