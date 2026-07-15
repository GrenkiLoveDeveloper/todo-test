import type { RouteRecordRaw } from 'vue-router';

const routes: Readonly<RouteRecordRaw[]> = [
  {
    name: 'main',
    path: '/',
    component: () => import('@/views/Main.vue'),
    meta: {
      layout: 'admin',
    },
  },
  {
    name: 'tasks-create',
    path: '/tasks/create',
    component: () => import('@/views/Tasks/TaskCreate.vue'),
    meta: {
      layout: 'admin',
    },
  },
  {
    name: 'tasks-edit',
    path: '/tasks/:id(\\d+)/edit',
    component: () => import('@/views/Tasks/TaskEdit.vue'),
    props: route => ({ id: Number(route.params.id) }),
    meta: {
      layout: 'admin',
    },
  },
  {
    name: 'login',
    path: '/login',
    component: () => import('@/views/Auth/Login.vue'),
    meta: {
      layout: 'default',
    },
  },
  {
    name: 'not-found',
    path: '/:pathMatch(.*)*',
    component: () => import('@/views/Error/NoPath.vue'),
    meta: {
      layout: 'default',
    },
  },
];

export default routes;
