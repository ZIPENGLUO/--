<template>
  <el-dialog v-model="dialogVisible" title="文章详情" width="55%" @close="handleClose">
    <el-form :model="formData" :rules="rules" ref="formRef" label-width="150px">
      <el-form-item label="文章标题" prop="title">
        <el-input v-model="formData.title" placeholder="请输入文章标题" maxlength="100" show-word-limit></el-input>
      </el-form-item>
      <el-form-item label="所属分类" prop="categoryId">
        <el-select v-model="formData.categoryId" placeholder="请选择所属分类" clearable style="width: 100%">
          <el-option
            v-for="category in props.categories"
            :key="category.value"
            :label="category.label"
            :value="category.value"
          ></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="文章摘要" prop="summary">
        <el-input
          v-model="formData.summary"
          placeholder="请输入文章摘要"
          maxlength="100"
          show-word-limit
          type="textarea"
          rows="4"
        ></el-input>
      </el-form-item>
      <el-form-item label="文章标签" prop="tags">
        <el-select v-model="formData.tagArray" multiple filterable placeholder="请选择或输入标签(可选)">
          <el-option v-for="tag in tagOptions" :key="tag" :value="tag" :label="tag"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="封面图片">
        <div class="cover-upload">
          <el-upload
            class="avatar-updator"
            :limit="1"
            :action="''"
            :before-upload="beforeUpload"
            :http-request="handleUploadRequest"
            accept=".jpg,.jpeg,.png"
          >
            <div v-if="!imgUrl" class="cover-placeholder">
              <p>点击上传图片</p>
            </div>
            <img v-else :src="imgUrl" class="cover-image" alt="" />
            <el-button @click.stop="handleDelete()" v-if="imgUrl" type="danger">删除图片</el-button>
          </el-upload>
        </div>
      </el-form-item>
      <el-form-item label="文章内容" prop="content">
        <RichTextEditor
          v-model="formData.content"
          :maxCharCount="5000"
          placeholder="请输入文章内容"
          @change="handleEditorChange"
          @created="handleEditorCreated"
          min-height="400px"
        ></RichTextEditor>
      </el-form-item>
    </el-form>
    <div class="article-preview" v-if="btnPreview">
      <h3>{{ formData.title }}</h3>
      <div v-html="formData.content"></div>
    </div>
    <template #footer>
      <el-button type="primary" @click="btnPreview = !btnPreview">{{ btnPreview ? "退出预览" : "预览效果" }}</el-button>
      <el-button type="primary" @click="handleClose">取消</el-button>
      <el-button type="primary" @click="handleSubmit" :loading="loading">{{
        isEdit ? "修改文章" : "创建文章"
      }}</el-button>
    </template>
  </el-dialog>
</template>

<script lang="ts" setup>
import { reactive, type PropType, ref, watch, computed, nextTick } from "vue";
import { ElMessage, type UploadRawFile } from "element-plus";
import { uploadFile, createArticle, updateArticle } from "@/api/admin";
import { fileBaseUrl } from "@/config";
import type {
  ArticleDetail,
  FormItemOption,
  ArticleDialogCommitData,
} from "@/types";
import RichTextEditor from "./RichTextEditor.vue";

const formRef = ref();
const props = defineProps({
  categories: {
    type: Array as PropType<FormItemOption[]>,
    default: () => [],
  },
  currentArticle: {
    type: Object as PropType<Partial<ArticleDetail> | null>,
    default: null,
  },
});

const formData = reactive({
  id: "",
  title: "",
  content: "",
  coverImage: "",
  categoryId: 1,
  summary: "",
  tags: "",
  tagArray: [],
});

const tagOptions = [
  "情绪管理",
  "焦虑",
  "抑郁",
  "压力",
  "睡眠",
  "冥想",
  "正念",
  "放松",
  "心理健康",
  "自我成长",
  "人际关系",
  "工作压力",
  "学习方法",
  "生活技巧",
];

/**
 * 【现代写法】Vue 3.4+ 推荐
 * 这一行代码就自动完成了：定义 prop、定义 emit、以及双向绑定的逻辑
 */
const dialogVisible = defineModel<boolean>({ default: false });

/**
 * // 1. 定义接收父组件值的 prop
 * const props = defineProps({
 *   modelValue: { type: Boolean, default: false }
 * })
 *
 * // 2. 定义通知父组件修改值的信号 emit
 * const emit = defineEmits(['update:modelValue'])
 *
 * // 3. 使用计算属性做中转，实现“双向绑定”
 * const dialogVisible = computed({
 *   get() {
 *     return props.modelValue // 读取父组件传进来的值
 *   },
 *   set(val) {
 *     emit('update:modelValue', val) // 当值改变时，发信号给父组件去修改
 *   }
 * })
 */

const handleClose = () => {
  // 无论是哪种写法，修改 dialogVisible.value 都会通知父组件同步状态
  dialogVisible.value = false;
  formRef.value.resetFields();
  imgUrl.value = "";
};

const rules = reactive({
  title: [
    {
      required: true,
      message: "请输入文章标题",
      trigger: "blur",
    },
    {
      max: 100,
      message: "长度不能超过100个字符",
      trigger: "blur",
    },
  ],
  categoryId: [
    {
      required: true,
      message: "请选择所属分类",
      trigger: "change",
    },
  ],
  content: [
    {
      required: true,
      message: "请输入文章内容",
      trigger: "blur",
    },
    {
      max: 5000,
      message: "字数不能超过5000个字符",
      trigger: "blur",
    },
  ],
});
// 文章封面图片预览
const imgUrl = ref("");
const beforeUpload = (file: UploadRawFile) => {
  const isImage = file.type.includes("image/");
  const isBig = file.size / 1024 / 1024 > 5;
  if (!isImage) {
    ElMessage.error("请上传图片");
    return false;
  }
  if (isBig) {
    ElMessage.error("图片大小不能超过5MB");
    return false;
  }
  return true;
};
const businessId = ref("");
const handleUploadRequest = async ({ file }: { file: UploadRawFile }) => {
  businessId.value = crypto.randomUUID();
  const fileRes = await uploadFile(file, {
    businessId: businessId.value,
  });
  imgUrl.value = fileBaseUrl + fileRes.filePath;
  formData.coverImage = fileRes.filePath;
  console.log("上传文件", fileRes.filePath);
};

const handleDelete = () => {
  imgUrl.value = "";
  formData.coverImage = "";
};

// 保存编辑器实例的引用
const editorInstance = ref(null);

const handleEditorChange = (data: any) => {
  console.log(data, "富文本内容");
  formData.content = data.html;
};

const handleEditorCreated = (editor: any) => {
  editorInstance.value = editor;
  // 编辑
  if (formData.content && editor) {
    editor.setHtml(formData.content);
  }
};

const btnPreview = ref(false);

//提交
const loading = ref(false);
const emit = defineEmits(["success"]);
const handleSubmit = () => {
  formRef.value.validate((valid: boolean) => {
    if (valid) {
      loading.value = true;
    }
    const submitData: ArticleDialogCommitData = {
      ...formData,
      tags: formData.tagArray.join(","),
    };
    delete (submitData as ArticleDialogCommitData).tagArray;
    console.log("要提交的数据:", submitData);
    if (isEdit.value) {
      updateArticle(submitData.id, submitData).then(() => {
        loading.value = false;
        ElMessage.success("修改成功");
        emit("success");
        handleClose();
      });
    } else {
      createArticle(submitData).then(() => {
        loading.value = false;
        ElMessage.success("创建成功");
        emit("success");
        handleClose();
      });
    }
  });
};

const isEdit = computed(() => !!props.currentArticle?.id);
watch(
  () => props.currentArticle,
  async (newval: Partial<ArticleDetail> | null) => {
    await nextTick();
    if (newval && newval.id) {
      Object.assign(formData, newval);
      imgUrl.value = newval.coverImage ? fileBaseUrl + newval.coverImage : "";
      businessId.value = newval.businessId || "";
      formData.tagArray = (newval.tags ? newval.tags.split(",") : []) as any;
    }
  },
);
</script>

<style lang="scss" scoped>
.cover-placeholder {
  width: 200px;
  height: 120px;
  border-radius: 6px;
  background-color: rgb(224, 224, 222);
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
}
.cover-image {
  width: 200px;
  height: 120px;
  border-radius: 6px;
  object-fit: cover;
}
</style>
