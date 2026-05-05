import { createRouter, createWebHistory } from 'vue-router';
import BackendLayout from '@/components/BackendLayout.vue';

//路由的配置
const backendRoutes = [
    {
        path: '/',
        redirect: '/back/dashboard'
    },
    {
        path: '/back',
        component: BackendLayout,
        redirect: '/back/dashboard',
        children: [
            {
                path: 'dashboard',
                component: () => import('@/page.vue/Dashboard.vue'),
                meta: {
                    title: '数据分析',
                    icon: 'PieChart'
                }
            },
            {
                path: 'knowledgebase',
                component: () => import('@/page.vue/Knowledge.vue'),
                meta: {
                    title: '知识文章',
                    icon: 'ChatLineSquare'
                }
            },
            {
                path: 'consultation',
                component: () => import('@/page.vue/Consultation.vue'),
                meta: {
                    title: '质询记录',
                    icon: 'Message'
                }
            },
            {
                path: 'emotional',
                component: () => import('@/page.vue/Emotional.vue'),
                meta: {
                    title: '情绪日志',
                    icon: 'User'
                }
            }
        ]
    }
]
const router = createRouter({
    history: createWebHistory(),
    routes: backendRoutes
})
export default router;