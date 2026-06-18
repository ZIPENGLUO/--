<template>
    <div class="auth-layout">
        <div class="left">
            <div class="title">
                心屿 Mind Isle
                <img :src="iconUrl" alt="">
            </div>
        </div>
        <div class="right">
            <RouterView></RouterView>
        </div>
    </div>
</template>
<script lang="ts" setup>
import { RouterView } from 'vue-router';

const iconUrl=new URL('../assets/logo.png',import.meta.url).href
</script>

<style scoped lang="scss">
.auth-layout {
    display: flex;
    height: 100vh;
    width: 100vw;
    .left{
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        flex: 1;
        .title{
            font-size: 30px;
            font-weight: 700;
        }
        .subtitle{
            font-size: 20px;
            font-weight: 500;
            width: 800px;
            margin-top: 20px;
        }
        img{
            width: 120px;
            height: 120px;
        }
    }
    .right {
        align-items: center;
        display: flex;
        flex: 1;
    }
}
</style>
