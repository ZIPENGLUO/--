<template>
  <el-form ref="formRef" :model="formData">
    <!-- 第一行：放所有的搜索条件框 ref获取表单实例，resetFields重置表单 -->
    <el-row :gutter="20">
      <template v-for="item in formItems" :key="item.prop">
        <el-col v-bind="item.col || { xs: 24, sm: 12, md: 8, lg: 6 }">
          <!-- 真正的响应式配置：屏幕缩小自动换行 -->
          <!-- 重点：prop是属性值，用于识别每一项 -->
          <el-form-item :label="item.label" :prop="item.prop">
            <component v-model="formData[item.prop]" :is="isComp(item.comp)" :placeholder="item.placeholder">
              <template v-if="item.comp === 'select'">
                <el-option label="全部" value=""></el-option>
                <el-option v-for="opt in item.options" :key="opt.value" :label="opt.label" :value="opt.value">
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
import type { PropType } from "vue";
import { ref } from "vue";
import type { FormItem } from "@/types";

// 3. 通用表单数据对象：键是字符串，值是任意类型的响应式对象
const formData = ref<Record<string, any>>({});

// 4. 接收 Props，并使用 FormItem[] 数组进行强类型约束
const props = defineProps({
  formItems: {
    type: Array as PropType<FormItem[]>,
    default: () => [],
  },
});

// 5. 将配置的组件类型转换为真实的 Element 组件名，并加以严格的联合类型规范
const isComp = (comp: FormItem["comp"]): string => {
  const compMap: Record<FormItem["comp"], string> = {
    input: "el-input",
    select: "el-select",
  };
  // 第二步：拿着传入的 comp 去查字典并返回结果
  return compMap[comp];
};

const formRef = ref();
const emit = defineEmits(["search", "reset"]);

const handleSearch = () => {
  emit("search", formData.value);
};

const handleReset = () => {
  // 企业级标准写法：调用 Element Plus 内部的重置方法
  if (formRef.value) {
    formRef.value.resetFields();
  }
  // 重置完之后，通常会自动触发一次搜索，重新拉取完整的无条件列表

  emit("reset");
  emit("search", formData.value);
};
</script>
