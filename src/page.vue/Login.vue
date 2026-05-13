<template>
    <div class="login">
        <div class="title">
            <div class="back-home">
                <el-icon>
                    <Back />
                </el-icon>
                <span>返回首页</span>
            </div>
            <div class="title-text">
                <h2>登录您的账户</h2>
                <p>请输入您的账户和密码</p>
            </div>
        </div>
        <div class="form-container">
            <el-form
                ref="loginFormRef"
                :model="formData"
                :rules="rules"
                label-position="top"
                >
                <el-form-item label="用户名和邮箱" prop="username">
                    <el-input v-model="formData.username" placeholder="请输入邮箱地址"></el-input>
                </el-form-item>
                <el-form-item label="密码" prop="password">
                    <el-input type="password" show-password v-model="formData.password" placeholder="请输入密码"></el-input>
                </el-form-item>
                <el-button type="primary" @click="submit">立即登录</el-button>
            </el-form>
            <div class="footer">
                <span>没有账号？</span>
                <router-link to="/register">去注册</router-link>
            </div>
        </div>
    </div>
</template>
<script lang="ts" setup>
import { reactive, ref } from 'vue';
import { login } from '@/api/admin';
import { useRouter } from 'vue-router';
import { ElMessage } from 'element-plus';
const router=useRouter();
const loginFormRef = ref();
const formData=reactive({
    username:"",
    password:""
})

const rules=reactive({
    username:[{
        required:true,
        message:"请输入用户名",
        trigger:"blur"
    }],
    password:[{
        required:true,
        message:"请输入密码",
        trigger:"blur"
    }]
})

const submit = () => {
    // 确保 DOM 中的 form 实例存在
    if (!loginFormRef.value) return;
    
    // 调用 Element Plus 提供的 validate 方法进行校验
    loginFormRef.value.validate((valid: boolean,fields:any) => {
        if (valid) {
            console.log("表单校验通过，正在登录...")
            login(formData).then((data: any) => {
                if (!data.token) {
                    return console.error("登录失败")
                }
                localStorage.setItem('token', data.token)
                localStorage.setItem('userInfo', JSON.stringify(data.userInfo))
                ElMessage.success("登录成功")
                if (data.userInfo.userType == 2) {
                    router.push("/back/dashboard");
                } else {
                    router.push("/");
                }
            })
            // TODO: 在这里添加发送登录请求的逻辑
        } else {
            console.log('表单校验未通过',fields);
            return false;
        }
    });
};

</script>

<style lang="scss" scoped>
.login{
    width: 384px;
    margin-left: 18%;
    .title{
        .back-home{
            margin-bottom: 60px;
        }
        .title-text{
            text-align: center;
            .h2{
                font-size: 32px;
                font-weight: 700;
                margin-bottom: 10px;
                color: #000;
            }
            .p{
                font-size: 14px;
                color: #929292;
                font-weight: 300;
            }
        }
    }
    .form-container {
        margin-top: 40px;
        .el-button{
            width: 100%;
            margin-top: 20px;
        }
        .footer {
            display: flex;
            justify-content: center;
            align-items: center;
            margin-top: 20px;
            span{
                color: #000000;
                font-weight: 300;
            }
            a{
                color: #4f1c93;
                font-weight: 500;
            }
        }
    }
}
</style>