import { api } from '@/service/HelperService';
import AppLayout from '@/layout/AppLayout.vue';
import { createRouter, createWebHistory } from 'vue-router';

const router = createRouter({
    history: createWebHistory(),
    routes: [
        {
            path: '/',
            name: 'index',
            redirect: '/devsite/create'
        },
        {
            path: '/devsite',
            component: AppLayout,
            meta: { requiresAuth: true },
            children: [
                {
                    path: '',
                    name: 'devsiteIndex',
                    meta: {
                        title: 'Create Magento Devsite',
                        requiresAuth: true
                    },
                    component: () => import('@/views/pages/devsite/Create.vue')
                },
                {
                    path: 'create',
                    name: 'devsiteCreate',
                    meta: {
                        title: 'Create Magento Devsite',
                        requiresAuth: true
                    },
                    component: () => import('@/views/pages/devsite/Create.vue')
                },
                {
                    path: 'list',
                    name: 'devsiteList',
                    meta: {
                        title: 'List Devsite',
                        requiresAuth: true
                    },
                    component: () => import('@/views/pages/devsite/List.vue')
                },
                {
                    path: 'log',
                    name: 'devsiteLog',
                    meta: {
                        title: 'Create New Devsite',
                        requiresAuth: true
                    },
                    component: () => import('@/views/pages/devsite/Log.vue')
                },
            ]
        },
        {
            path: '/demo',
            component: AppLayout,
            meta: { requiresAuth: true },
            children: [
                {
                    path: '',
                    name: 'demoIndex',
                    meta: {
                        title: 'Create Magento Demosite',
                        requiresAuth: true
                    },
                    component: () => import('@/views/pages/demo/Manage.vue')
                },
                {
                    path: 'create',
                    name: 'demoCreate',
                    meta: {
                        title: 'Create Magento Demosite',
                        requiresAuth: true
                    },
                    component: () => import('@/views/pages/demo/Manage.vue')
                },
                {
                    path: 'log',
                    name: 'demoLog',
                    meta: {
                        title: 'Demosite Logs',
                        requiresAuth: true
                    },
                    component: () => import('@/views/pages/demo/Log.vue')
                },
            ]
        },
        {
            path: '/shopify',
            component: AppLayout,
            meta: { requiresAuth: true },
            children: [
                {
                    path: '',
                    name: 'shopify',
                    meta: {
                        title: 'Create Shopify Dev App',
                        requiresAuth: true
                    },
                    component: () => import('@/views/pages/shopify/Create.vue')
                },
                {
                    path: 'list',
                    name: 'shopifyList',
                    meta: {
                        title: 'List Shopify Dev App',
                        requiresAuth: true
                    },
                    component: () => import('@/views/pages/shopify/List.vue')
                },
                {
                    path: 'log',
                    name: 'shopifyLog',
                    meta: {
                        title: 'Composer Logs',
                        requiresAuth: true
                    },
                    component: () => import('@/views/pages/shopify/Log.vue')
                },
                {
                    path: 'snf',
                    name: 'SnfManage',
                    component: AppLayout,
                    meta: {
                        title: 'Search N Filter',
                        requiresAuth: true
                    },
                    component: () => import('@/views/pages/snf/Manage.vue')
                },
            ]
        },
        {
            path: '/composer',
            component: AppLayout,
            meta: { requiresAuth: true },
            children: [
                {
                    path: '',
                    name: 'composer',
                    meta: {
                        title: 'Build Composer',
                        requiresAuth: true
                    },
                    component: () => import('@/views/pages/composer/Composer.vue')
                },
                {
                    path: 'package',
                    name: 'composerPackage',
                    meta: {
                        title: 'Build Composer Package',
                        requiresAuth: true
                    },
                    component: () => import('@/views/pages/composer/Package.vue')
                },
                {
                    path: 'log',
                    name: 'composerLog',
                    meta: {
                        title: 'Composer Logs',
                        requiresAuth: true
                    },
                    component: () => import('@/views/pages/composer/Log.vue')
                },
            ]
        },
        {
            path: '/user',
            meta: { requiresAuth: true },
            children: [
                {
                    path: 'edit',
                    name: 'userEdit',
                    meta: {
                        title: 'Update Account Information',
                        requiresAuth: true
                    },
                    component: () => import('@/views/pages/user/Edit.vue')
                },
                {
                    path: 'changepassword',
                    name: 'userChangePassword',
                    meta: {
                        title: 'Change Password',
                        requiresAuth: true
                    },
                    component: () => import('@/views/pages/user/Password.vue')
                },
            ]
        },
        {
            path: '/auth',
            children: [
                {
                    path: 'login',
                    name: 'login',
                    meta: {
                        title: 'Login'
                    },
                    component: () => import('@/views/pages/auth/Login.vue')
                },
                {
                    path: 'logout',
                    name: 'logout',
                    meta: {
                        title: 'Logout'
                    },
                    component: () => import('@/views/pages/auth/Logout.vue')
                },
                {
                    path: 'signup',
                    name: 'signup',
                    meta: {
                        title: 'Register Account'
                    },
                    component: () => import('@/views/pages/auth/Signup.vue')
                },
                {
                    path: 'access',
                    name: 'accessDenied',
                    meta: {
                        title: 'Deny'
                    },
                    component: () => import('@/views/pages/auth/AccessDenied.vue')
                },
                {
                    path: 'error',
                    name: 'error',
                    meta: {
                        title: 'Error'
                    },
                    component: () => import('@/views/pages/auth/Error.vue')
                }
            ]
        },
        {
            path: '/pages/notfound',
            name: 'notfound',
            component: () => import('@/views/pages/NotFound.vue')
        }
    ]
});

async function fetchUser() {
    try {
        const res = await api.get('/user');
        return res.data.data;
    } catch (err) {
        return false;
    }
}

router.beforeEach(async (to, from, next) => {
    if (to.meta.requiresAuth) {
        const isAuthenticated = await fetchUser();

        if (isAuthenticated) {
            document.cookie = `fullName=${isAuthenticated.fullName}; path=/; max-age=31536000`;
            next();
        } else {
            next({
                path: 'auth/login',
                query: { redirect: to.fullPath }
            });
        }
    } else {
        next();
    }
});


export default router;
