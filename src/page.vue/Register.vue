<template>
  <div class="container">
    <div class="title">
      <div class="back-home" @click="router.push('/')" style="cursor: pointer">
        <el-icon>
          <Back />
        </el-icon>
        <span>返回首页</span>
      </div>
      <div class="title-text">
        <h2>创建您的用户</h2>
        <p>请填写注册信息</p>
      </div>
    </div>
    <div class="form-container">
      <el-form :model="formData" :rules="rules" ref="submitFormRef" label-position="top">
        <el-form-item label="用户名" prop="username">
          <el-input v-model="formData.username" placeholder="请输入用户名" />
        </el-form-item>
        <el-form-item label="邮箱" prop="email">
          <el-input v-model="formData.email" placeholder="请输入邮箱" />
        </el-form-item>
        <el-form-item label="昵称" prop="nickname">
          <el-input v-model="formData.nickname" placeholder="请输入昵称(可选)" />
        </el-form-item>
        <el-form-item label="手机号" prop="phone">
          <el-input v-model="formData.phone" placeholder="请输入手机号(可选)" />
        </el-form-item>
        <el-form-item label="密码" prop="password">
          <el-input v-model="formData.password" type="password" placeholder="请输入密码" show-password />
        </el-form-item>
        <el-form-item label="确认密码" prop="confirmPassword">
          <el-input v-model="formData.confirmPassword" type="password" placeholder="请再次输入密码" show-password />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="submit">注册</el-button>
        </el-form-item>
      </el-form>
      <div class="footer">
        <span>已有账号？</span>
        <router-link to="/auth/login">去登录</router-link>
      </div>
    </div>
  </div>
</template>
<script lang="ts" setup>
import { reactive, ref } from "vue";
import { useRouter } from "vue-router";
import { register } from "@/api/user";
import { ElMessage, type FormInstance } from "element-plus";

const router = useRouter();
const submitFormRef = ref<FormInstance>();
const formData = ref({
  username: "",
  email: "",
  nickname: "",
  phone: "",
  password: "",
  confirmPassword: "",
  gender: 0,
  userType: 1,
});
const rules = reactive({
  username: [
    {
      required: true,
      message: "请输入用户名",
      trigger: "blur",
    },
  ],
  email: [
    {
      required: true,
      message: "请输入邮箱",
      trigger: "blur",
    },
  ],
  password: [
    {
      required: true,
      message: "请输入密码",
      trigger: "blur",
    },
  ],
  confirmPassword: [
    {
      required: true,
      message: "请输入确认密码",
      trigger: "blur",
    },
  ],
});
const submit = async () => {
  if (!submitFormRef.value) return;

  submitFormRef.value.validate((valid: boolean) => {
    if (!valid) {
      return;
    }
    register(formData.value)
      .then((res: any) => {
        console.log(res);
        if (res && res.code && res.code !== 200) {
          ElMessage.error(res.msg || res.message || "注册失败");
          return;
        }
        ElMessage.success("注册成功");
        router.push("/auth/login");
      })
      .catch((err) => {
        console.error("注册失败", err);
      });
  });
};
</script>

<style lang="scss" scoped>
.container {
  width: 384px;
  margin-left: 18%;
  .title {
    .title-text {
      text-align: center;
      .h2 {
        font-size: 32px;
        font-weight: 700;
        margin-bottom: 10px;
        color: #000;
      }
      .p {
        font-size: 14px;
        color: #929292;
        font-weight: 300;
      }
    }
  }
  .form-container {
    margin-top: 40px;
    .el-button {
      width: 100%;
      margin-top: 20px;
    }
    .footer {
      display: flex;
      justify-content: center;
      align-items: center;
      margin-top: 20px;
      span {
        color: #000000;
        font-weight: 300;
      }
      a {
        color: #4f1c93;
        font-weight: 500;
      }
    }
  }
}
</style>
