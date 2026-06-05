import { createRouter, createWebHistory } from 'vue-router';
import BackendLayout from '@/components/BackendLayout.vue';
import AuthLayout from '@/components/AuthLayout.vue';
import FrontendLayout from '@/components/FrontendLayout.vue';
import { ElMessage } from 'element-plus';

//路由的配置
const backendRoutes = [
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
    },
    {
        path: '/auth',
        component: AuthLayout,
        children: [
            {
                path: 'login',
                component: () => import('@/page.vue/Login.vue'),
                meta: {
                    title: '登录'
                }
            },
            {
                path: 'register',
                component: () => import('@/page.vue/Register.vue'),
                meta: {
                    title: '注册'
                }
            }
        ]
    }
]

const frontendRoutes = [
    {
        path: '/',
        component: FrontendLayout,
        redirect: '/home',
        children: [
            {
                path: 'home',
                component: () => import('@/page.vue/Home.vue'),
            },
            {
                path: 'Communicate',
                component: () => import('@/page.vue/Communicate.vue'),

            },
            {
                path: 'EmotionDiary',
                component: () => import('@/page.vue/EmotionDiary.vue'),
            },
            {
                path: 'knowledgebase',
                component: () => import('@/page.vue/FrontendKonwledge.vue'),
            },
            {
                path: 'knowledgebase/article/:id',
                component: () => import('@/page.vue/ArticleDetail.vue'),
                props:true
            }
        ]
    }
]
const router = createRouter({
    history: createWebHistory(),
    routes: [
        ...backendRoutes,
        ...frontendRoutes,
        {
            path: '/:pathMatch(.*)*',
            name: 'NotFound',
            component: () => import('@/page.vue/NotFound.vue')
        }
    ]
})

router.beforeEach((to, _from, next) => {
    const token = localStorage.getItem("token")
    if (token) {
        const userInfo = JSON.parse(localStorage.getItem("userInfo") as string)
        if (userInfo?.userType == 2) {
            if (to.path.startsWith('/back')) {
                next()
            } else {
                next('/back/dashboard')
            }
        } else if (userInfo?.userType == 1) {
            if (to.path.startsWith('/back')) {
                next('/home')
            } else {
                next()
            }
        } else {
            next() // ← 兜底：userType 既不是 1 也不是 2 时，正常放行，防止页面空白
        }
    } else {
        // 未登录状态下，拦截后台路由以及前台需要登录的路由
        const protectedPaths = ['/Communicate', '/EmotionDiary']
        if (to.path.startsWith('/back') || protectedPaths.includes(to.path)) {
            ElMessage.warning('请先登录以使用该功能')
            next('/auth/login')
        } else {
            next() // ← 兜底：未登录访问公开页面（如登录页、首页、知识库）必须放行
        }
    }
})
export default router;