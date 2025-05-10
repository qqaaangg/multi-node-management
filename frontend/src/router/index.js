import AppLayout from '@/layout/AppLayout.vue';
import { createRouter, createWebHistory } from 'vue-router';

const router = createRouter({
    history: createWebHistory(),
    routes: [
        {
            path: '/',
            name: 'index',
            component: () => import('@/views/pages/Landing.vue')
        },
        {
            path: '/devsite',
            component: AppLayout,
            children: [
                {
                    path: '',
                    name: 'devsiteIndex',
                    meta: {
                        title: 'Create Magento Devsite'
                    },
                    component: () => import('@/views/pages/devsite/Create.vue')
                },
                {
                    path: 'create',
                    name: 'devsiteCreate',
                    meta: {
                        title: 'Create Magento Devsite'
                    },
                    component: () => import('@/views/pages/devsite/Create.vue')
                },
                {
                    path: 'list',
                    name: 'devsiteList',
                    meta: {
                        title: 'List Devsite'
                    },
                    component: () => import('@/views/pages/devsite/List.vue')
                },
                {
                    path: 'log',
                    name: 'devsiteLog',
                    meta: {
                        title: 'Create New Devsite'
                    },
                    component: () => import('@/views/pages/devsite/Log.vue')
                },
            ]
        },
        {
            path: '/demo',
            component: AppLayout,
            children: [
                {
                    path: '',
                    name: 'demoIndex',
                    meta: {
                        title: 'Create Magento Demosite'
                    },
                    component: () => import('@/views/pages/demo/Create.vue')
                },
                {
                    path: 'create',
                    name: 'demoCreate',
                    meta: {
                        title: 'Create Magento Demosite'
                    },
                    component: () => import('@/views/pages/demo/Create.vue')
                },
                {
                    path: 'list',
                    name: 'demoList',
                    meta: {
                        title: 'List Demosite'
                    },
                    component: () => import('@/views/pages/demo/List.vue')
                },
                {
                    path: 'log',
                    name: 'demoLog',
                    meta: {
                        title: 'Demosite Logs'
                    },
                    component: () => import('@/views/pages/demo/Log.vue')
                },
            ]
        },
        {
            path: '/pages/notfound',
            name: 'notfound',
            component: () => import('@/views/pages/NotFound.vue')
        },
        {
            path: '/auth/login',
            name: 'login',
            component: () => import('@/views/pages/auth/Login.vue')
        },
        {
            path: '/auth/access',
            name: 'accessDenied',
            component: () => import('@/views/pages/auth/AccessDenied.vue')
        },
        {
            path: '/auth/error',
            name: 'error',
            component: () => import('@/views/pages/auth/Error.vue')
        }
    ]
});

export default router;
