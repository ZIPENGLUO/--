// 表单下拉选择框的选项类型
export interface FormItemOption {
  label: string;
  value: string | number | boolean;
}

// 统一的搜索字段配置类型
export interface FormItem {
  comp: "input" | "select";             // 限制组件类型只能是这几种
  prop: string;                         // 发送给后端的属性名
  label: string;                        // 前端展示的标题名称
  placeholder?: string;                 // 可选：输入框占位提示语
  options?: FormItemOption[];           // 可选：下拉选择项
  col?: Record<string, number>;         // 可选：响应式布局列宽配置
}

//知识文章分类接口
export interface CategoryItem{
  id:number;
  categoryName:string;
  articleCount?:number;
  createdAt?:string;
  description?:string;
  sortOrder?:number;
  status?:number;
  statusText?:string;
  updatedAt?:string;
}

//知识文章数据接口
export interface ArticleItem{
    id:string;
    categoryId: number;
    categoryName: string;
    title: string;
    summary: string;
    coverImage: string;
    tags: string;
    authorName: string;
    readCount: number;
    status: number;
    statusText: string;
    isFavorited: boolean;
    favoriteCount: number;
    publishedAt: string;
    createdAt: string;
    updatedAt: string;
}
// 用户基本信息接口
export interface UserInfo {
  id?: string | number;
  username: string;
  avatar?: string;
  userType: number; // 1: 前台用户, 2: 管理员
  email?: string;
}
// 登录接口返回数据接口
export interface LoginResult {
  token: string;
  userInfo: UserInfo;
}
//知识文章详情
export interface ArticleDetail {
        id: string,
        categoryId: number,
        categoryName: string,
        title: string,
        summary: string,
        content: string,
        coverImage: string,
        tags: string,
        tagArray: Array<string>,
        authorId: number,
        authorName: string,
        readCount: number,
        status: number,
        statusText: string,
        isFavorited: boolean,
        businessId?: string,
        publishedAt: string,
        createdAt: string,
        updatedAt: string
}
//咨询列表
export interface ConsultationList {
  records: ConsultationRecordItem[],
  total: number,
  size: number,
  current: number,
  pages: number
}

//咨询记录
export interface ConsultationRecordItem {
  id: number,
  userId: number,
  userNickname: string,
  sessionTitle: string,
  startedAt: string,
  durationMinutes: number,
  messageCount: number,
  lastMessageContent: string,
  lastMessageTime: string
}
//咨询对话详情
export interface ConsultationRecordMessage { 
  id: number,
  sessionId: number,
  senderType: number,
  senderTypeDesc: string,
  messageType: number,
  messageTypeDesc: string,
  content: string,
  createdAt: string,
  contentLength: number,
  contentPreview: string
}
//情绪日记
export interface EmotionalDiaryItem {
  id: number,
  userId: number,
  username: string,
  nickname: string,
  diaryDate: string,
  moodScore: number,
  dominantEmotion: string,
  emotionTriggers: string,
  diaryContent: string,
  diaryContentPreview: string,
  sleepQuality: number,
  stressLevel: number,
  createdAt: string,
  updatedAt: string,
  hasAiEmotionAnalysis: boolean,
  aiAnalysisStatus: string,
  contentLength: number,
  aiEmotionAnalysis: string
}
export interface EmotionalDiaryPage {
    records: EmotionalDiaryItem[];
    total: number;
    size: number;
    current: number;
    pages: number;
}
//情绪分析详情
export interface AIEmotionAnalysisResult {
 primaryEmotion: string;
 emotionScore: number;
 isNegative: boolean;
 riskLevel: number;
 keywords: string[];
 suggestion: string;
 icon: string;
 label: string;
 riskDescription: string;
 improvementSuggestions: string[];
 timestamp: number;
}

export interface SystemOverview {
  totalUsers: number;
  activeUsers: number;
  totalDiaries: number;
  totalSessions: number;
  avgMoodScore: number;
  todayNewUsers: number;
  todayNewDiaries: number;
  todayNewSessions: number;
}

export interface HeatmapGridItem {
  x: number;
  y: number;
  value: number;
  avgMoodScore: number;
  dominantEmotion: string;
}

export interface EmotionHeatmap {
  gridData: HeatmapGridItem[][];
  emotionDistribution: Record<string, number>;
  peakEmotionTime: string;
  dateRange: string;
}

export interface EmotionTrendItem {
  date: string;
  avgMoodScore: number;
  recordCount: number;
  positiveRatio: number;
  negativeRatio: number;
  dominantEmotion: string;
}

export interface ConsultationTrendItem {
  date: string;
  sessionCount: number;
  userCount: number;
}

export interface ConsultationStats {
  totalSessions: number;
  avgDurationMinutes: number;
  dailyTrend: ConsultationTrendItem[];
}

export interface UserActivityItem {
  date: string;
  activeUsers: number;
  newUsers: number;
  diaryUsers: number;
  consultationUsers: number;
}

export interface AIDashboard {
  systemOverview: SystemOverview;
  emotionHeatmap: EmotionHeatmap;
  emotionTrend: EmotionTrendItem[];
  consultationStats: ConsultationStats;
  userActivity: UserActivityItem[];
}
//ArticleUpLoadFileResult
export interface ArticleUpLoadFileResult {
  id: number,
  originalName: string,
  filePath: string,
  fileSize: number,
  fileType: string,
  fileTypeDesc: string,
  businessType: string,
  businessTypeDesc: string,
  businessId: string,
  businessField: string,
  uploadUserId: number,
  isTemp: boolean,
  status: number,
  createTime: string,
  fileExtension: string,
  isExpired: boolean
}
//ArticalDialog提交的数据
export interface ArticleDialogCommitData {
  id:string;
  title:string;
  content:string;
  coverImage:string;
  categoryId:number;
  summary:string;
  tags:string;
  tagArray?:Array<string>;
}
//sessionitme
export interface SessionItem {
  id: string;
  userNickname: string;
  sessionTitle: string;
  startedAt: string;
  durationMinutes: number;
  messageCount: number;
  lastMessageContent?: string;
}
//communicate
//sessionList
export interface SessionList {
  current: number;
  pages: number;
  records: SessionItem[];
  size: number;
  total: number;
}
//Chatmessage
export interface ChatMessage extends Omit<Partial<ConsultationRecordMessage>, "id"> {
  id: number | string;
  senderType: number;
  content: string;
  createdAt?: string;
  isError?: boolean;
}
//currentsession
export interface CurrentSession {
  sessionId: string;
  status: string;
  sessionTitle: string;
  id?: string | number;
}
//currentemotion
export interface CurrentEmotion {
  primaryEmotion: string,
  emotionScore: number,
  isNegative: boolean,
  riskLevel: number,
  suggestion: string,
  improvementSessions: string[],
  riskDescription: string,
}

//startSession response
export interface StartSessionResult {
  sessionId: string;
  userHash: number;
  initialMessage: string;
  startTime: number;
  expiryTime: number;
  status: string;
  messageCount: number;
}
//frontendKnowledge
export interface ArticleList {
  records: ArticleItem[];
  total: number;
  size: number;
  current: number;
  pages: number;
}
  
  
  
  








