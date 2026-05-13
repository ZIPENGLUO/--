<template>
<el-form ref="formRef" :model="formData">
   <!-- 第一行：放所有的搜索条件框 -->
   <el-row :gutter="20">
       <template v-for="item in formItems" :key="item.prop">
        <el-col v-bind="item.col || { xs: 24, sm: 12, md: 8, lg: 6 }"> <!-- 真正的响应式配置：屏幕缩小自动换行 -->
            <!-- 重点：prop前面必须有冒号，代表动态绑定 -->
            <el-form-item :label="item.label" :prop="item.prop">
                <component v-model="formData[item.prop]" :is="isComp(item.comp)" :placeholder="item.placeholder" >
                    <template v-if="item.comp ==='select'">
                        <el-option label="全部" value=""></el-option>
                        <el-option 
                            v-for="opt in item.options" 
                            :key="opt.value"
                            :label="opt.label" 
                            :value="opt.value">
                        </el-option>
                    </template>
                </component>
            </el-form-item>
        </el-col>
       </template> 
   </el-row>
   
   <!-- 第二行：专门放按钮 -->
   <el-row>
        <el-button type="primary" @click="handleSearch">搜索</el-button>
        <el-button @click="handleReset">重置</el-button>
   </el-row>
</el-form>
</template>

<script setup lang="ts">
import type { PropType } from 'vue'
import { ref } from 'vue';

const formData = ref<any>({})

const props = defineProps({
    formItems: {
        type: Array as PropType<any[]>,
        default: () => []
    }
})

const isComp = (comp:string) => {
    // 第一步：造一个组件名称对照表（字典）
    const compMap: any = {
        input: 'el-input',
        select: 'el-select',      
    }
    // 第二步：拿着传入的 comp 去查字典并返回结果
    return compMap[comp]
}

const formRef = ref()
const emit = defineEmits(['search','reset'])

const handleSearch = () => {
    emit('search',formData.value)
}

const handleReset = () => {
    // 企业级标准写法：调用 Element Plus 内部的重置方法
    if (formRef.value) {
        formRef.value.resetFields()
    }
    // 重置完之后，通常会自动触发一次搜索，重新拉取完整的无条件列表

    emit('reset')
    emit('search', formData.value)
}
</script>