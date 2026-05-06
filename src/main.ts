import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import router from './router'

import { createPinia } from 'pinia'

// 1. 创建应用实例
const app = createApp(App)

// 2. 安装插件
app.use(ElementPlus)
//全局注册图标
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
    app.component(key, component)
}
app.use(router)
app.use(createPinia())

// 3. 挂载
app.mount('#app')

