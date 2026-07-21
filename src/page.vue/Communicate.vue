<template>
  <div class="consultation-container">
    <div class="sidebar">
      <div class="ai-assistant-info">
        <div class="breathing-circle">
          <el-image :src="robot" alt="AI助手" style="width: 25px; height: 25px"></el-image>
        </div>
        <h3 class="assistant-name">心屿AI</h3>
        <div class="online-status">
          <span class="status-dot"></span>
          <span>在线服务中</span>
        </div>
      </div>
      <div class="emotion-garden">
        <div class="garden-header">
          <div class="garden-title">情绪花园</div>
        </div>
        <div class="emotion-info">
          <div class="emotion-name">{{ currentEmotion.primaryEmotion }}</div>
          <div class="emotion-score">{{ currentEmotion.emotionScore }}</div>
        </div>
        <div class="warm-tips">
          <div class="emotion-status-text">
            <span class="status-label">当前情绪:</span>
            <span class="status-emotion">{{ currentEmotion.isNegative ? "需要关注" : "很不错" }}</span>
          </div>
          <div class="emotion-intensity">
            <span class="intensity-dots">
              <span
                v-for="dot in 3"
                :key="dot"
                class="dot"
                :class="{ active: getIntensityClass(currentEmotion.emotionScore) >= dot }"
              ></span>
              <span class="intensity-text">{{ getRiskText(currentEmotion.riskLevel) }}</span>
            </span>
          </div>
          <!--建议卡片-->
          <div class="warm-suggestion" v-if="currentEmotion.suggestion">
            <div class="suggestion-icon">💝</div>
            <div class="suggestion-content">
              <div class="suggestion-title">给你的小建议</div>
              <div class="suggestion-text">{{ currentEmotion.suggestion }}</div>
            </div>
          </div>
          <div class="healing-actions" v-if="currentEmotion.improvementSessions?.length > 0">
            <div class="actions-title">推荐活动</div>
            <div class="actions-list">
              <div class="action-item" v-for="action in currentEmotion.improvementSessions" key="action">
                <div class="action-icon">✨</div>
                <div class="action-text">{{ action }}</div>
              </div>
            </div>
            <div class="risk-notice" v-if="currentEmotion.isNegative && currentEmotion.riskLevel > 1">
              <div class="notice-icon">🤗</div>
              <div class="notice-content">
                <div class="notice-title">温馨提示</div>
                <div class="notice-text">{{ currentEmotion.riskDescription }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="session-history">
        <h4 class="session-title">会话列表</h4>
        <div class="session-list">
          <div
            class="session-item"
            v-for="session in sessionList"
            :key="session.id"
            @click="handleSessionClick(session)"
          >
            <div class="session-info">
              <div class="session-title">
                <span>{{ session.sessionTitle }}</span>
                <div class="session-meta">
                  <span>{{ session.startedAt }}</span>
                </div>
                <div class="session-preview">
                  <span>{{ session.lastMessageContent || 0 }}</span>
                </div>
                <div class="session-stats">
                  <span>
                    <el-icon>
                      <ChatRound />
                    </el-icon>
                    {{ session.messageCount || 0 }}
                  </span>
                  <span>
                    <el-icon>
                      <Clock />
                    </el-icon>
                    {{ session.durationMinutes || 0 }}
                  </span>
                </div>
              </div>
              <div class="session-actions">
                <el-button text @click.stop="handleDeleteSession(session.id)" title="删除" type="danger">
                  <el-icon>
                    <Delete />
                  </el-icon>
                </el-button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="chat-main">
      <div class="chat-header">
        <div class="header-left">
          <div class="chat-avatar">
            <el-image :src="heart" style="width: 25px; height: 25px"></el-image>
          </div>
          <div class="chat-info">
            <h2>心屿AI</h2>
            <p>您贴心的心理AI助手</p>
          </div>
        </div>
        <el-button circle @click="createNewSession" title="新建对话">
          <el-icon>
            <plus />
          </el-icon>
        </el-button>
      </div>
      <!--问候语-->
      <div class="chat-messages">
        <div class="message-item ai-message" v-if="messageList.length === 0">
          <div class="message-avatar">
            <el-image :src="robot" alt="AI助手" style="width: 16px; height: 16px"></el-image>
          </div>
          <div class="message-content">
            <div class="message-bubble">
              <p>您好, 我是心屿AI, 很高兴能和您聊天, 请告诉我,今天感觉怎么样? 有什么需要分享的吗?</p>
            </div>
            <div class="message-time">刚刚</div>
          </div>
        </div>
        <!-- 聊天消息区域 -->
        <div
          class="message-item"
          v-for="msg in messageList"
          :key="msg.id"
          :class="msg.senderType === 1 ? 'user-message' : 'ai-message'"
        >
          <div class="message-avatar">
            <el-image v-if="msg.senderType === 1" :src="user" alt="用户" style="width: 16px; height: 16px"></el-image>
            <el-image v-else :src="robot" alt="AI助手" style="width: 16px; height: 16px"></el-image>
          </div>
          <div class="message-content">
            <div class="message-bubble">
              <div v-if="msg.senderType === 2 && isAityping && !msg.content" class="typing-indicator">
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
              </div>
              <div v-else-if="msg.isError" class="error-message">
                {{ msg.content }}
              </div>
              <MarkdownRenderer
                v-else-if="msg.senderType === 2 && !msg.isError"
                :content="msg.content"
                :is-ai-message="true"
              />
              <div v-else-if="msg.senderType === 1" v-html="formatContent(msg.content)"></div>
            </div>
            <div class="message-time">{{ msg.senderType === 2 && isAityping ? "AI正在输入..." : msg.createdAt }}</div>
          </div>
        </div>
      </div>
      <!--对话消息输入框-->
      <div class="chat-input">
        <div class="input-container">
          <el-input
            v-model="inputMessage"
            type="textarea"
            :rows="3"
            placeholder="请输入您想分享的内容"
            :disabled="isAityping"
            clearable
            @keydown.enter="handleKeydown"
            class="message-input"
          />
          <div class="input-footer">
            <span>按Enter键发送,Shift+Enter换行</span>
            <span>{{ inputMessage.length }}/500</span>
          </div>
        </div>
        <el-button @click="sendMessage" type="primary" class="send-btn">
          <el-icon>
            <promotion />
          </el-icon>
        </el-button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { startSession, getSessionList, deleteSession, getConversationDetail, getSessionEmotion } from "@/api/user";
import { onMounted } from "vue";
import { ElMessage, ElMessageBox } from "element-plus";
import MarkdownRenderer from "@/components/MarkdownRenderer.vue";
import { fetchEventSource } from "@microsoft/fetch-event-source";
import type { SessionItem, ChatMessage, CurrentSession, CurrentEmotion, StartSessionResult } from "@/types";

const robot = new URL("@/assets/robot-fill.png", import.meta.url).href;
const heart = new URL("@/assets/like.png", import.meta.url).href;
const user = new URL("@/assets/users.png", import.meta.url).href;

//新建会话
const createNewSession = () => {
  const newSession = {
    sessionId: `temp_${Date.now()}`,
    status: "TEMP",
    sessionTitle: "新对话",
  };
  currentSession.value = newSession;
  messageList.value = [];
};

//对话消息
const messageList = ref<ChatMessage[]>([]);
//用户输入框内容
const inputMessage = ref("");
//当前会话
const currentSession = ref<CurrentSession | null>(null);
//用户是否输入
const isAityping = ref(false);
//用户会话列表
const sessionList = ref<SessionItem[]>([]);
//情绪花园
const currentEmotion = ref<CurrentEmotion>({
  primaryEmotion: "平静",
  emotionScore: 50,
  isNegative: false,
  riskLevel: 0,
  suggestion: "情绪状态平稳",
  improvementSessions: [],
  riskDescription: "情绪需要关注",
});
const loadSessionEmotion = async (sessionId: string) => {
  const id = sessionId.toString().startsWith("session_") ? sessionId : `session_${sessionId}`;
  const res = await getSessionEmotion(id);
  currentEmotion.value = res;
};
const getIntensityClass = (score: number) => {
  if (score >= 61) {
    return 3;
  }
  if (score >= 31) {
    return 2;
  }
  return 1;
};
const getRiskText = (riskLevel: number) => {
  switch (riskLevel) {
    case 0:
      return "正常";
    case 1:
      return "关注";
    case 2:
      return "预警";
    default:
      return "正常";
  }
};
//定义键盘enter事件
const handleKeydown = (e: KeyboardEvent) => {
  if (e.isComposing) return;
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    sendMessage();
  }
};

//用户发送消息
const sendMessage = () => {
  if (!inputMessage.value.trim()) return;
  if (isAityping.value) {
    ElMessage.error("请稍等片刻，AI正在回复中");
    return;
  }
  if (!currentSession.value) return;
  //置空对话框
  const msg = inputMessage.value.trim();
  inputMessage.value = "";
  //如果没有会话或是临时会话，则先创建一个新的会话
  if (currentSession.value.status === "TEMP") {
    startNewSession(msg);
  } else {
    messageList.value.push({
      id: Date.now(),
      senderType: 1,
      content: msg,
      createdAt: new Date().toLocaleTimeString(),
    });
    startAiResponse(currentSession.value.sessionId, msg);
  }
};
//开始新会话
const startNewSession = async (msg: string) => {
  if (!currentSession.value) return;
  const sessionParams = {
    initialMessage: msg,
    sessionTitle: "",
  };
  if (currentSession.value.sessionTitle === "新对话") {
    sessionParams.sessionTitle = `心屿AI助手 - ${new Date().toLocaleDateString()}`;
  } else {
    sessionParams.sessionTitle = currentSession.value.sessionTitle;
  }
  const response: StartSessionResult = await startSession(sessionParams);
  console.log("创建会话", response);
  //将接口返回的数据赋值给当前会话
  const sessionData = {
    sessionId: response.sessionId,
    status: response.status,
    sessionTitle: sessionParams.sessionTitle,
  };
  if (currentSession.value && currentSession.value.status === "TEMP") {
    //如果是临时会话，则将临时会话状态更新为正式会话
    Object.assign(currentSession.value, sessionData);
  } else {
    //如果是正式会话，则将当前会话赋值给新会话
    currentSession.value = sessionData;
  }
  getSession();
  //开始流式对话
  startAiResponse(currentSession.value.sessionId, msg);
};

const startAiResponse = (sessionId: string, msg: string) => {
  if (isAityping.value) {
    ElMessage.error("请稍等片刻，AI正在回复中");
    return;
  }
  isAityping.value = true;
  const aiMssage = {
    id: `ai_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    senderType: 2,
    content: "",
    createdAt: new Date().toISOString(),
  };
  messageList.value.push(aiMssage);
  //调用流式接口
  const ctrl = new AbortController(); //js中用于流式请求中断
  fetchEventSource("/api/psychological-chat/stream", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Token: localStorage.getItem("token") || "",
      Accept: "text/event-stream",
    },
    body: JSON.stringify({
      sessionId,
      userMessage: msg,
    }),
    signal: ctrl.signal, //用于随时终止请求
    async onopen(response) {
      if (response.headers.get("content-type") !== "text/event-stream") {
        throw new Error("服务器返回非流式数据");
      }
    },
    onmessage(event) {
      const raw = event.data.trim();
      if (!raw) return;
      const eventName = event.event;
      //当前会话的AI消息
      //const aiMessage=messageList.value.find((msg)=>msg.id===aimMssage.id)
      const aiMessage = messageList.value[messageList.value.length - 1];
      if (eventName === "done") {
        isAityping.value = false;
        ctrl.abort();
        //加载情绪花园
        if (currentSession.value) {
          loadSessionEmotion(currentSession.value.sessionId);
        }
        return;
      }
      const payload = JSON.parse(raw);
      const ok = String(payload.code) === "200";
      if (ok && payload.data && payload.data.content) {
        aiMessage.content += payload.data.content;
      } else if (!ok) {
        handleError(payload.message || "发生未知错误");
      }
    },
    onerror: (err) => {
      handleError(err || "AI回复失败，请稍后重试");
      throw err;
    },
    onclose() {
      if (currentSession.value) {
        loadSessionEmotion(currentSession.value.sessionId);
      }
    },
  });
};

const handleError = (error: string) => {
  const aiMessage = messageList.value[messageList.value.length - 1];
  if (aiMessage) {
    aiMessage.content += `\n\n**[对话异常]**${error}`;
  }
  isAityping.value = false;
  ElMessage.error("AI回复失败，请稍后重试");
};

const getSession = async () => {
  const res = await getSessionList({
    current: 1,
    size: 10,
  });
  sessionList.value = res.records;
};

//删除会话
const handleDeleteSession = async (sessionId: string) => {
  try {
    await ElMessageBox.confirm("确定要删除该会话吗？此操作不可逆！", "提示", {
      confirmButtonText: "确定",
      cancelButtonText: "取消",
      type: "warning",
    });
    await deleteSession(sessionId);
    ElMessage.success("删除成功");

    // 如果当前选中的是正在被删除的会话，重置当前会话和消息
    if (
      currentSession.value &&
      (currentSession.value.id === sessionId || currentSession.value.sessionId === sessionId)
    ) {
      createNewSession();
    }

    getSession();
  } catch (error) {
    if (error !== "cancel") {
      console.error("删除失败:", error);
      ElMessage.error("删除失败");
    }
  }
};
const handleSessionClick = async (session: SessionItem) => {
  const res = await getConversationDetail(session.id);
  messageList.value = res;
  //更新当前会话对象数据
  const sessionData = {
    sessionId: "session_" + session.id,
    status: "ACTIVE",
    sessionTitle: session.sessionTitle,
    id: session.id,
  };
  loadSessionEmotion(sessionData.sessionId);
  currentSession.value = sessionData;
};
//格式化用户消息
const formatContent = (content: string) => {
  if (!content) return "";
  return content.replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\n/g, "<br>");
};

onMounted(() => {
  createNewSession();
  getSession();
});
</script>

<style scoped lang="scss">
.consultation-container {
  margin: 0 auto;
  width: 100%;
  max-width: 1400px;
  display: flex;
  gap: 24px;
  padding: 20px;

  .sidebar {
    width: 320px;

    .ai-assistant-info {
      margin-bottom: 20px;
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(255, 252, 248, 0.95) 100%);
      border-radius: 16px;
      padding: 16px;
      box-shadow:
        0 8px 32px rgba(91, 89, 87, 0.06),
        0 2px 8px rgba(0, 0, 0, 0.04);
      border: 1px solid rgba(73, 70, 68, 0.08);
      backdrop-filter: blur(10px);
      transition: all 0.3s ease;

      .breathing-circle {
        width: 60px;
        height: 60px;
        background: linear-gradient(135deg, #676766 0%, #807f7e 100%);
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        margin: 0 auto 12px;
        animation: breathing 4s ease-in-out infinite;
        box-shadow: 0 6px 24px rgba(123, 123, 123, 0.25);
        position: relative;
      }

      .assistant-name {
        font-size: 16px;
        font-weight: 700;
        background: linear-gradient(135deg, #6b6b6b, #696867);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        text-align: center;
        background-clip: text;
        margin: 0 0 12px;
      }

      .online-status {
        display: flex;
        align-items: center;
        justify-content: center;
        color: #059669;
        font-size: 12px;
        font-weight: 600;

        .status-dot {
          width: 8px;
          height: 8px;
          background: #059669;
          border-radius: 50%;
          margin-right: 8px;
          animation: pulse 2s infinite;
          box-shadow: 0 0 8px rgba(5, 150, 105, 0.4);
        }
      }
    }

    .session-history {
      background: white;
      border-radius: 16px;
      padding: 16px;
      box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
      margin-bottom: 20px;
      min-height: 250px;
      display: flex;
      flex-direction: column;

      .section-title {
        font-size: 16px;
        font-weight: 600;
        color: #333;
        margin: 0 0 16px;
        display: flex;
        align-items: center;
        justify-content: space-between;
      }

      .session-list {
        overflow-y: auto;
        max-height: 200px;
        scrollbar-width: thin;
        scrollbar-color: rgba(64, 150, 255, 0.3) transparent;

        .session-item {
          position: relative;
          display: flex;
          align-items: flex-start;
          gap: 12px;
          padding: 12px;
          margin-bottom: 8px;
          border-radius: 12px;
          cursor: pointer;
          transition: all 0.3s ease;
          border: 2px solid transparent;

          &:hover {
            background: #f8f9ff;
            border-color: #e6f0ff;
          }

          &.active {
            background: #e6f0ff;
            border-color: #4096ff;
          }

          .session-info {
            flex: 1;

            .session-title {
              font-weight: 500;
              font-size: 14px;
              color: #333;
              margin-bottom: 4px;
              white-space: nowrap;
              overflow: hidden;
              text-overflow: ellipsis;

              .session-meta {
                display: flex;
                align-items: center;
                gap: 8px;
                margin-bottom: 6px;

                .session-time {
                  font-size: 12px;
                  color: #999;
                }
              }

              .session-preview {
                width: 200px;
                font-size: 12px;
                color: #666;
                margin-bottom: 6px;
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
              }

              .session-stats {
                display: flex;
                align-items: center;
                gap: 12px;

                span {
                  font-size: 12px;
                  color: #999;
                  display: flex;
                  align-items: center;
                  gap: 4px;
                }
              }
            }

            .session-actions {
              position: absolute;
              top: 10px;
              right: 12px;
            }
          }
        }

        .no-sessions-text {
          text-align: center;
          font-size: 14px;
          color: #999;
        }
      }
    }

    .emotion-garden {
      background: linear-gradient(135deg, #fef9e7 0%, #fcf4e6 50%, #f6f0e8 100%);
      border-radius: 20px;
      padding: 16px;
      margin-bottom: 20px;
      box-shadow: 0 8px 32px rgba(252, 244, 230, 0.8);
      border: 1px solid rgba(255, 255, 255, 0.2);
      position: relative;
      overflow: hidden;
      min-height: 300px;

      .garden-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 20px;
        position: relative;
        z-index: 2;

        .garden-title {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 16px;
          font-weight: 600;
          color: #8b4513;
        }
      }

      .emotion-info {
        margin: 0 auto;
        width: 80px;
        height: 80px;
        border-radius: 50%;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        z-index: 10;
        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
        border: 2px solid rgba(255, 255, 255, 0.8);
        background: linear-gradient(135deg, #ff9a9e 0%, #fecfef 50%, #fecfef 100%);
        color: #fff;

        .emotion-name {
          font-size: 15px;
          font-weight: 600;
          line-height: 1;
          margin-bottom: 2px;
        }

        .emotion-score {
          font-size: 14px;
          font-weight: 700;
          opacity: 0.9;
        }
      }

      .warm-tips {
        text-align: center;
        margin-bottom: 16px;

        .emotion-status-text {
          margin-bottom: 12px;

          .status-label {
            font-size: 14px;
            color: #8b7355;
            margin-right: 8px;
          }

          .status-emotion {
            font-size: 16px;
            font-weight: 600;
            padding: 4px 12px;
            border-radius: 16px;
            display: inline-block;
          }
        }

        .emotion-intensity {
          margin-bottom: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;

          .intensity-dots {
            display: flex;
            gap: 4px;

            .dot {
              width: 8px;
              height: 8px;
              border-radius: 50%;
              background: #e0e0e0;
              transition: all 0.3s ease;

              &.active {
                background: linear-gradient(135deg, #ff9a9e, #fecfef);
                transform: scale(1.2);
                box-shadow: 0 2px 8px rgba(255, 154, 158, 0.4);
              }
            }
          }

          .intensity-text {
            font-size: 12px;
            color: #8b7355;
            font-weight: 500;
          }
        }

        .warm-suggestion {
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.95), rgba(255, 255, 255, 0.8));
          border-radius: 16px;
          padding: 12px;
          margin-bottom: 16px;
          display: flex;
          align-items: flex-start;
          gap: 10px;
          border: 1px solid rgba(255, 255, 255, 0.6);
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.08);

          .suggestion-icon {
            font-size: 20px;
            flex-shrink: 0;
            margin-top: 2px;
          }

          .suggestion-content {
            text-align: left;
            flex: 1;

            .suggestion-title {
              font-size: 14px;
              font-weight: 600;
              color: #8b7355;
              margin-bottom: 6px;
            }

            .suggestion-text {
              font-size: 13px;
              color: #6b5b47;
              line-height: 1.5;
            }
          }
        }

        .healing-actions {
          margin-bottom: 16px;

          .actions-title {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            font-size: 14px;
            font-weight: 600;
            color: #8b7355;
            margin-bottom: 16px;
          }

          .actions-list {
            display: flex;
            flex-direction: column;
            gap: 10px;

            .action-item {
              background: linear-gradient(135deg, rgba(255, 255, 255, 0.9), rgba(255, 255, 255, 0.7));
              border-radius: 12px;
              padding: 12px;
              display: flex;
              align-items: center;
              gap: 10px;
              border: 1px solid rgba(255, 255, 255, 0.5);
              box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06);
              text-align: left;

              .action-icon {
                font-size: 14px;
                color: #ffd700;
                flex-shrink: 0;
              }

              .action-text {
                font-size: 12px;
                color: #6b5b47;
                line-height: 1.4;
                flex: 1;
              }
            }
          }
        }

        .risk-notice {
          background: linear-gradient(135deg, #fff9e6, #ffeaa7);
          border-radius: 16px;
          padding: 16px;
          display: flex;
          align-items: flex-start;
          gap: 12px;
          border: 1px solid rgba(82, 82, 81, 0.6);
          box-shadow: 0 6px 20px rgba(65, 64, 62, 0.3);

          .notice-icon {
            font-size: 20px;
            flex-shrink: 0;
            margin-top: 2px;
          }

          .notice-content {
            flex: 1;

            .notice-title {
              font-size: 14px;
              font-weight: 600;
              color: #5f5d5b;
              margin-bottom: 6px;
            }

            .notice-text {
              font-size: 13px;
              color: #4b4945;
              line-height: 1.5;
            }
          }
        }
      }
    }
  }

  .chat-main {
    background: linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 252, 250, 0.98) 100%);
    border-radius: 20px;
    box-shadow:
      0 12px 40px rgba(157, 156, 154, 0.08),
      0 4px 16px rgba(0, 0, 0, 0.04);
    border: 1px solid rgba(114, 112, 110, 0.1);
    backdrop-filter: blur(10px);
    display: flex;
    flex-direction: column;
    overflow: hidden;
    flex: 1;
    height: 772.4px;
    .chat-header {
      background: linear-gradient(135deg, #a7a6a6 0%, #555454 100%);
      color: white;
      padding: 20px 24px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      position: relative;
      flex-shrink: 0;

      .header-left {
        display: flex;
        align-items: center;

        .chat-avatar {
          width: 48px;
          height: 48px;
          background: rgba(255, 255, 255, 0.25);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-right: 16px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
          position: relative;
          z-index: 1;
        }

        .chat-info {
          h2 {
            font-size: 20px;
            font-weight: 700;
            margin-bottom: 4px;
            color: #fff;
          }

          p {
            font-size: 14px;
          }
        }
      }
    }

    .chat-messages {
      flex: 1;
      overflow-y: auto;
      padding: 24px;
      display: flex;
      flex-direction: column;
      gap: 16px;
      background: linear-gradient(135deg, rgba(162, 160, 160, 0.02) 0%, rgba(206, 204, 202, 0.05) 100%);
      min-height: 0;
      max-height: calc(100vh - 200px);
      scrollbar-width: thin;
      scrollbar-color: rgba(213, 213, 213, 0.3) transparent;

      .message-item {
        display: flex;
        align-items: flex-start;
        gap: 12px;

        .message-avatar {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 14px;
          color: white;
          flex-shrink: 0;
        }

        &.ai-message {
          .message-avatar {
            background: linear-gradient(135deg, #4c4c4b, #444444);
            box-shadow: 0 4px 12px rgba(114, 114, 113, 0.3);
          }
        }

        &.user-message {
          .message-avatar {
            background: linear-gradient(135deg, #6b7280, #4b5563);
            box-shadow: 0 4px 12px rgba(107, 111, 118, 0.3);
          }
        }

        .message-content {
          max-width: 70%;

          .message-bubble {
            background: linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(255, 252, 248, 0.95) 100%);
            border-radius: 16px;
            padding: 12px 16px;
            position: relative;
            animation: fadeInUp 0.4s ease-out;
            border: 1px solid rgba(109, 107, 105, 0.1);
            box-shadow: 0 4px 16px rgba(144, 141, 139, 0.05);

            .typing-indicator {
              display: flex;
              gap: 4px;
              padding: 8px 0;

              .typing-dot {
                width: 8px;
                height: 8px;
                background: #ccc;
                border-radius: 50%;
                animation: typing 1.5s ease-in-out infinite;

                &:nth-child(2) {
                  animation-delay: 0.2s;
                }

                &:nth-child(3) {
                  animation-delay: 0.4s;
                }
              }
            }

            /* 错误消息样式 */
            .error-message {
              background: linear-gradient(135deg, #fef2f2 0%, #fecaca 100%);
              border: 1px solid #f87171;
              border-radius: 12px;
              padding: 12px 16px;
              color: #991b1b;
              font-weight: 500;
              display: flex;
              align-items: center;
              gap: 8px;
            }
          }

          .message-time {
            font-size: 12px;
            color: #999;
            margin-top: 4px;
          }
        }
      }
    }

    .chat-input {
      border-top: 1px solid rgba(251, 146, 60, 0.1);
      padding: 20px 24px;
      display: flex;
      gap: 12px;
      align-items: flex-end;
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.5) 0%, rgba(255, 252, 248, 0.7) 100%);
      backdrop-filter: blur(10px);
      flex-shrink: 0;

      .input-container {
        flex: 1;
        .textarea {
          border-radius: 40px;
        }
      }

      .input-footer {
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-size: 12px;
        color: #78716c;
        font-weight: 500;
      }

      .send-btn {
        height: 60px;
        width: 60px;
        border-radius: 16px;
        background: linear-gradient(135deg, #28597c 0%, #31527a 100%) !important;
        border: none !important;
        box-shadow: 0 6px 20px rgba(46, 68, 96, 0.25);
        transition: all 0.3s ease;
        margin-bottom: 22px;
      }
    }
  }
}
</style>
