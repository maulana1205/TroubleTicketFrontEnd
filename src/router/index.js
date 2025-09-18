import Admin from '@/layout/Admin.vue'
import Auth from '@/layout/Auth.vue'
import { useAuthStore } from '@/stores/Auth.js'
import Dashboard from '@/views/admin/Dashboard.vue'
import TicketList from '@/views/admin/ticket/TicketList.vue'
import TicketDetail from '@/views/admin/ticket/TicketDetail.vue'
import Login from '@/views/auth/Login.vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from '@/layout/App.vue'
import AppDashboard from '@/views/app/Dashboard.vue'
import AppTicketDetail from '@/views/app/TicketDetail.vue'
import AppTicketCreate from '@/views/app/TicketCreate.vue'
import Register from '@/views/auth/Register.vue'
import ExportReport from '@/views/admin/ExportReport.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
  path: '/',
  component: App,
  children: [
    {
      path: '',
      name: 'app.dashboard',
      component: AppDashboard,
      meta: {
        requiresAuth: true,
        title: 'Dashboard',
      },
    },
    {
      path: 'ticket/:code',
      name: 'app.ticket.detail',
      component: AppTicketDetail,
      meta: {
        requiresAuth: true,
        title: 'Ticket Detail',
      },
    },
    {
      path: 'ticket/create',
      name: 'app.ticket.create',
      component: AppTicketCreate,
    },
    {
      path: 'profile',
      name: 'ProfileUser',
      component: () => import('@/views/app/Profile.vue'),
      meta: { requiresAuth: true, role: 'user' }
    },
  ],
},

    {
        path: '/admin',
        component: Admin,
        children: [
          {
            path: 'dashboard',
            name: 'admin.dashboard',
            component: Dashboard,
            meta: {
                requiresAuth: true,
                title: 'Dashboard',
                },
            },
            {
                path: 'ticket',
                name: 'admin.ticket',
                component: TicketList,
                meta: {
                    requiresAuth: true,
                    title: 'Ticket',
                },
            },
            {
                path: 'ticket/:code',
                name: 'admin.ticket.detail',
                component: TicketDetail,
                meta: {
                    requiresAuth: true,
                    title: 'Ticket Detail',
                },
            },
            {
            path: '/admin/profile',
            name: 'AdminProfile',
            component: () => import('@/views/admin/Profile.vue'),
            meta: { title: 'Profil Admin' }
          },
          {   
                        path: '/admin/register',
                        name: 'register',
                        component: Register,
                    },
                    {
                path: '/admin/export',
                name: 'admin.export',
                component: () => import('@/views/admin/ExportReport.vue'),
                meta: { requiresAuth: true, role: 'admin' },
            },
        ],
    },
            {
                path: '/Auth',
                component: Auth,
                props: { title: 'Login' },
                children: [
                    {
                        path: 'login',
                        name: 'login',
                        component: Login,
                    },

                ],
            },
            
    ],
});

router.beforeEach(async (to, from, next) => {
  const authStore = useAuthStore()

  if (to.meta.requiresAuth) {
    if (authStore.token) {
      try {
        if (!authStore.user) {
          await authStore.checkAuth()
        }

        next()
      } catch (error) {
        next({ name: 'login' })
      }
    } else {
      next({ name: 'login' })
    }
  } else if (to.meta.requiresUnauth && authStore.token) {
    next({ name: 'dashboard' })
  } else {
    next()
  }
})

export default router
