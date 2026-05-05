<template>
<div class="page-head">
    <div class="page-title">{{props.title}}</div>
    <div class="page-action">
        <slot name="buttons"></slot>
    </div>
</div>
</template>

<script setup lang="ts">
const props = defineProps({
    title: {
        type: String,
        default: '页面标题'
    }
})
</script>

<style lang="scss" scoped>
.page-head{
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 10px;
    .page-title{
        font-weight: bold;
        font-size: 20px;
    }
    .page-action{
        display: flex;
        gap: 10px;
    }
}
</style>
