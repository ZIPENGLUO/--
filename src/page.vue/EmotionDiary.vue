<template>
  <div class="emotionDiary-container">
    <div class="header-section">
      <div class="header-content">
        <el-image :src="heart" style="width: 60px; height: 60px"></el-image>
        <h1>情绪日记</h1>
      </div>
    </div>
    <div class="content">
      <!-- 情绪评分 -->
      <div class="diary-card">
        <div class="title">今日情绪评分</div>
        <div class="section">
          <p>您今天的情绪状态如何?(1-10分)</p>
          <div class="rate">
            <el-rate v-model="diaryForm.moodScore" :max="10" :texts="emotionStatus" show-text size="large"></el-rate>
          </div>
        </div>
      </div>
      <!-- 主要情绪 -->
      <div class="diary-card">
        <div class="title">主要情绪</div>
        <div class="emotion-grid">
          <div
            v-for="emotion in emotionOptions"
            :key="emotion.name"
            class="emotion-card"
            :class="{ selected: diaryForm.dominateEmotion === emotion.name }"
            @click="selectEmotion(emotion.name)"
          >
            <el-image :src="emotion.Url" style="width: 45px; height: 45px"></el-image>
            <div class="emotion-name">{{ emotion.name }}</div>
          </div>
        </div>
      </div>
      <!-- 详细记录与生活指标 -->
      <div class="diary-card">
        <div class="title">详细记录</div>
        <div class="detail-form">
          <div class="form-group">
            <div class="form-label">情绪触发因素</div>
            <el-input
              v-model="diaryForm.emotionTriggers"
              type="textarea"
              :rows="3"
              placeholder="发生了什么让您感到开心或不快？"
              maxlength="1000"
              show-word-limit
            />
          </div>
          <div class="form-group">
            <div class="form-label">今日感想</div>
            <el-input
              v-model="diaryForm.diaryContent"
              type="textarea"
              :rows="5"
              placeholder="记录下你的心情和想法"
              maxlength="2000"
              show-word-limit
            />
          </div>

          <!-- 生活指标（移动到 detail-form 内部） -->
          <div class="life-indicators">
            <div class="indicator-group">
              <div class="form-label">睡眠质量</div>
              <el-select v-model="diaryForm.sleepQuality" placeholder="请选择睡眠质量">
                <el-option value="1" label="很差"></el-option>
                <el-option value="2" label="较差"></el-option>
                <el-option value="3" label="一般"></el-option>
                <el-option value="4" label="良好"></el-option>
                <el-option value="5" label="优秀"></el-option>
              </el-select>
            </div>
            <div class="indicator-group">
              <div class="form-label">压力程度</div>
              <el-select v-model="diaryForm.stressLevel" placeholder="请选择压力程度">
                <el-option value="1" label="很小"></el-option>
                <el-option value="2" label="较小"></el-option>
                <el-option value="3" label="一般"></el-option>
                <el-option value="4" label="较大"></el-option>
                <el-option value="5" label="很大"></el-option>
              </el-select>
            </div>
          </div>
          <div class="action-buttons">
            <el-button @click="reset">重置</el-button>
            <el-button type="primary" @click="submit">提交</el-button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from "vue";
import { dayjs, ElMessage } from "element-plus";
import { submitDiary } from "@/api/user";
const heart = new URL("@/assets/like.png", import.meta.url).href;
const emotionOptions = [
  { name: "开心", Url: new URL("@/assets/开心.png", import.meta.url).href },
  { name: "平静", Url: new URL("@/assets/平静.png", import.meta.url).href },
  { name: "焦虑", Url: new URL("@/assets/焦虑.png", import.meta.url).href },
  { name: "悲伤", Url: new URL("@/assets/悲伤.png", import.meta.url).href },
  { name: "兴奋", Url: new URL("@/assets/兴奋.png", import.meta.url).href },
  { name: "疲惫", Url: new URL("@/assets/疲惫.png", import.meta.url).href },
  { name: "惊讶", Url: new URL("@/assets/惊讶.png", import.meta.url).href },
  { name: "困惑", Url: new URL("@/assets/困惑.png", import.meta.url).href },
];

const selectEmotion = (emotion: string) => {
  diaryForm.dominateEmotion = emotion;
};

const emotionStatus = [
  "绝望崩溃",
  "消沉抑郁",
  "焦虑烦躁",
  "低落不悦",
  "平静淡然",
  "轻松惬意",
  "愉悦舒心",
  "欢欣满足",
  "兴奋欣喜",
  "极致幸福",
];
const diaryForm = reactive({
  diaryDate: dayjs().format("YYYY-MM-DD"),
  moodScore: null,
  dominateEmotion: "",
  emotionTriggers: "",
  diaryContent: "",
  sleepQuality: null,
  stressLevel: null,
});
const reset = () => {
  Object.assign(diaryForm, {
    diaryDate: dayjs().format("YYYY-MM-DD"),
    moodScore: null,
    dominateEmotion: "",
    emotionTriggers: "",
    diaryContent: "",
    sleepQuality: null,
    stressLevel: null,
  });
};
const submit = async () => {
  if (!diaryForm.moodScore) {
    ElMessage.error("请选择情绪评分");
    return;
  }
  await submitDiary(diaryForm);
  ElMessage.success("提交成功");
  reset();
};
</script>

<style scoped lang="scss">
.emotionDiary-container {
  background: linear-gradient(135deg, #fafbfc 0%, #f7f9fc 50%, #f2f6fa 100%);
  .header-section {
    background: linear-gradient(135deg, #7ed321 0%, #f5a623 100%);
    color: white;
    padding: 48px;
    .header-content {
      display: flex;
      align-items: center;
      gap: 12px;
    }
  }
  .content {
    margin: 0 auto;
    width: 980px;
    padding: 20px;
    .diary-card {
      margin-bottom: 20px;
      background: white;
      border-radius: 10px;
      padding: 20px;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
      .title {
        margin-bottom: 20px;
        font-size: 25px;
        font-weight: 600;
        color: #374151;
      }
      .section {
        margin-bottom: 20px;
        p {
          font-size: 15px;
          color: #6b7280;
          margin-bottom: 15px;
        }
      }
      .emotion-grid {
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
        .emotion-card {
          padding: 15px;
          border: 2px solid #e5e7eb;
          border-radius: 15px;
          text-align: center;
          cursor: pointer;
          background: #f9fafb;
          .emotion-name {
            margin-top: 10px;
            padding: 0 75px;
            color: #374151;
          }
          &.selected {
            border-color: #7ed321;
            background: #f0fdf4;
            transform: translateY(-3px);
          }
        }
      }
      .detail-form {
        .form-label {
          margin: 10px 0;
          color: #374151;
        }
        .life-indicators {
          display: flex;
          gap: 20px;
          .indicator-group {
            flex: 1;
          }
        }
        .action-buttons {
          margin-top: 40px;
        }
      }
    }
  }
}
</style>
