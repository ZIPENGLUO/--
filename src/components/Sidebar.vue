<template>
        <el-menu
        :collapse="isCollapse"
        :collapse-transition="false"
        default-active="2"
        class="menu-style"
        @open="handleOpen"
        @close="handleClose"
        
         >
        <div class="brand">
            <img :src="iconUrl" alt="logo" :class="{'collapse-logo': isCollapse}">
            <div v-show="!isCollapse" class="title">
                <div>心屿 后台</div>
                <div>Mind Isle</div>
            </div>
        </div>
        <el-menu-item @click="selectMenu(item)" v-for="item in router.options.routes[1].children" :key="item.path" :index="'/back/'+item.path">
          <el-icon><component :is="item.meta?.icon"></component></el-icon>
          <span>{{item.meta?.title}}</span>
        </el-menu-item>
        </el-menu>
</template>
<script lang="ts" setup>
import { useRouter } from 'vue-router';
import { useAdminStore } from '@/stores/admin';
import { computed } from 'vue';
const router = useRouter();
const iconUrl = new URL('../assets/logo.jpg', import.meta.url).href;

const selectMenu = (item:any) => {
    const currentRoute = router.options.routes[1]
    router.push(`${currentRoute.path}/${item.path}`)
}
const isCollapse = computed(() => {
    return useAdminStore().isCollapse
})
const handleOpen = () => {
    
}
const handleClose =()=>{
    
}
</script>
<style lang="scss" scoped>
.menu-style{
    height: 100%;
    .brand{
    display: flex;
    align-items: center;
    justify-content: center;
    img{
        height: 70px;
        width: 70px;
        border-radius: 16px;
        transition: all 0.3s; /* 加上过渡动画，收缩时更平滑 */
    }
    img.collapse-logo {
        height: 40px;
        width: 40px;
        border-radius: 10px;
    }
    .title{
        margin-left: 10px;
        margin-top: 5px;
        white-space: nowrap; /* 防止折叠过程中文字换行折叠 */
    }
}
}
</style>