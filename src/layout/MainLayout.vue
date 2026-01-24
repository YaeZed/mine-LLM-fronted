<template>
  <div class="app-container">
    <!-- 左侧侧边栏 -->
    <aside class="sidebar" :class="{ collapsed: isCollapsed }">
      <!-- 1. 顶部汉堡菜单 -->
      <div class="top-bar">
        <button class="menu-btn" @click="toggleSidebar" title="展开/收起菜单">
          <svg viewBox="0 0 24 24" width="24" height="24" class="icon">
            <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z" fill="currentColor" />
          </svg>
        </button>
      </div>

      <!-- 2. 新建排查按钮 (胶囊 -> 圆形 变形) -->
      <div class="action-area">
        <div class="new-chat-btn" @click="goHome" title="发起新对话">
          <span class="plus-icon">＋</span>

          <span class="btn-text">发起新对话</span>
        </div>
      </div>

      <!-- 3. 历史对话菜单 -->
      <nav class="nav-menu custom-scrollbar">
        <div class="nav-group-title">最近对话</div>
        <div
          v-show="!isCollapsed"
          v-for="chat in chatHistory"
          :key="chat.id"
          class="nav-item"
          :class="{ active: currentChatId === chat.id }"
          @click="selectChat(chat.id)"
          :title="chat.title"
        >
          <span class="nav-text">{{ chat.title }}</span>
        </div>
      </nav>

      <!-- 4. 底部区域 -->
      <div class="bottom-area">
        <div class="nav-item" title="更多">
          <svg class="nav-icon" viewBox="0 0 24 24">
            <path
              d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"
              fill="currentColor"
            />
          </svg>
          <span class="nav-text">更多</span>
        </div>

        <div class="nav-item" title="系统设置">
          <svg class="nav-icon" viewBox="0 0 24 24">
            <path
              d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L3.16 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.04.64.09.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.04.24.24.41.48.41h3.84c.24 0 .43-.17.47-.41l.36-2.54c.59-.24 1.13-.57 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.08-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z"
              fill="currentColor"
            />
          </svg>
          <span class="nav-text">系统设置</span>
        </div>

        <div class="location-tag">
          <span class="dot"></span>
          <!-- 地点文字加一层 span 包裹 -->
          <span class="loc-text">开发版本</span>
        </div>
      </div>
    </aside>

    <!-- 右侧内容区 (保持不变) -->
    <main class="main-content">
      <router-view v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const isCollapsed = ref(false)

const toggleSidebar = () => {
  isCollapsed.value = !isCollapsed.value
}

const goHome = () => {
  router.push('/')
}
// 模拟数据：增加条目以展示滚动条效果
const currentChatId = ref(1)
const chatHistory = ref([
  { id: 1, title: '煤矿通风安全隐患智能辨识' },
  { id: 2, title: 'Git 命令行入门指南' },
  { id: 3, title: 'Transformer 自注意力机制详解' },
  { id: 4, title: '复刻B站前端技术栈指南' },
  { id: 5, title: 'RAG数据加载与Unstructured库' },
  { id: 6, title: 'Django 框架入门指南' },
  { id: 7, title: 'Vue3 Composition API 最佳实践' },
  { id: 8, title: 'Three.js 3D 矿井模型加载' },
  { id: 9, title: 'WebSocket 实时数据传输' },
  { id: 10, title: 'Python 数据分析与可视化' },
  { id: 11, title: 'Docker 容器化部署流程' },
  { id: 12, title: 'Nginx 反向代理配置' },
  { id: 13, title: 'Redis 缓存策略设计' },
  { id: 13, title: 'Redis 缓存策略设计' },
  { id: 13, title: 'Redis 缓存策略设计' },
  { id: 13, title: 'Redis 缓存策略设计' },
  { id: 13, title: 'Redis 缓存策略设计' },
  { id: 13, title: 'Redis 缓存策略设计' },
  { id: 13, title: 'Redis 缓存策略设计' },
  { id: 13, title: 'Redis 缓存策略设计' },
  { id: 13, title: 'Redis 缓存策略设计' },
])
const selectChat = (id: number) => {
  currentChatId.value = id
}
</script>

<style scoped>
/* 容器 */
.app-container {
  display: flex;
  height: 100vh;
  width: 100vw;
  background-color: var(--bg-color);
  overflow: hidden;
}

/* --- Sidebar 核心动画逻辑 --- */
.sidebar {
  width: 280px;
  height: 100vh;
  background: var(--bg-color);
  display: flex;
  flex-direction: column;
  padding: 12px;
  /* 关键1：平滑的宽度过渡 */
  transition: width 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  overflow: hidden; /* 关键2：宽度变小时裁剪内容，防止撑开 */
  flex-shrink: 0; /* 防止右侧内容挤压侧边栏 */
}

.sidebar.collapsed {
  width: 76px; /* 收缩后宽度 */
}

/* --- 文字淡入淡出核心 (No Jitter) --- */
/* 所有文字元素的通用样式 */
.nav-text,
.btn-text,
.nav-group-title,
.loc-text {
  opacity: 1;
  white-space: nowrap;
  /* 关键3：不仅过渡 Opacity，还过渡 Width 和 Margin */
  /* 设置一个足够大的 max-width 确保展开时文字能显示完整 */
  max-width: 200px;
  transition:
    opacity 0.2s ease,
    max-width 0.3s ease,
    margin 0.3s ease;
  transition-delay: 0.1s;
}

/* 收缩状态下的文字 */
.sidebar.collapsed .nav-text,
.sidebar.collapsed .btn-text,
.sidebar.collapsed .nav-group-title,
.sidebar.collapsed .loc-text {
  opacity: 0;
  max-width: 0; /* 关键：宽度塌缩为 0 */
  margin-left: 0; /* 关键：边距塌缩为 0 */
  pointer-events: none;
  transition-delay: 0s;
}

/* --- 汉堡菜单 --- */
.top-bar {
  height: 48px;
  display: flex;
  align-items: center;
  padding-left: 12px;
  margin-bottom: 20px;
}
.menu-btn {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: none;
  background: transparent;
  cursor: pointer;
  color: #444;
  display: flex;
  align-items: center;
  justify-content: center;
}
.menu-btn:hover {
  background: rgba(0, 0, 0, 0.05);
}
.menu-btn:focus {
  border: none;
}

/* --- 新建按钮变形动画 --- */
.action-area {
  margin-bottom: 20px;
  width: 100%;
  padding-left: 8px;
  transition: width 0.3s;
}
.sidebar.collapsed .action-area {
  width: 0;
}

.new-chat-btn {
  display: flex;
  align-items: center;
  background-color: #dde3ea;
  color: #1f1f1f;
  height: 46px;
  /* 展开时：宽度自动撑开，也可以设个固定值比如 140px */
  padding: 0 16px;
  border-radius: 30px;
  cursor: pointer;
  overflow: hidden; /* 裁剪 */
  /* 关键4：按钮形状过渡 */
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  min-width: 24px; /* 保证收缩时是个圆 */
}

.new-chat-btn:hover {
  background-color: #dbe4f0;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
}

.plus-icon {
  font-size: 24px;
  color: #444;
  flex-shrink: 0; /* 防止图标被压缩 */
}

.btn-text {
  margin-left: 12px;
}
/* 收缩时，btn-text 因为上面的通用样式会塌缩 */

/* --- 导航菜单 --- */
.nav-menu {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
  overflow-y: auto; /* 开启 Y 轴滚动 */
  overflow-x: hidden;
  min-height: 0;
  /* === 核心实现：滚动阴影 === */

  /* 必须确保背景色是不透明的，这样遮罩层才能生效 */
  background-color: var(--bg-color);

  background-image:
    /* 1. 顶部遮罩 (随内容滚动) - 颜色设为你的背景色 */
    linear-gradient(var(--bg-color) 30%, rgba(255, 255, 255, 0)),
    /* 2. 底部遮罩 (随内容滚动) */ linear-gradient(rgba(255, 255, 255, 0), var(--bg-color) 70%),
    /* 3. 顶部阴影 (固定在容器顶部) */
      radial-gradient(farthest-side at 50% 0, rgba(0, 0, 0, 0.1), rgba(0, 0, 0, 0)),
    /* 4. 底部阴影 (固定在容器底部) */
      radial-gradient(farthest-side at 50% 100%, rgba(0, 0, 0, 0.1), rgba(0, 0, 0, 0));

  /* 设置每个层的位置 */
  background-position:
    0 0,
    /* 顶部遮罩位置 */ 0 100%,
    /* 底部遮罩位置 */ 0 0,
    /* 顶部阴影位置 */ 0 100%; /* 底部阴影位置 */

  /* 设置每个层的大小 */
  background-size:
    100% 20px,
    /* 遮罩高度 40px，保证平滑过渡 */ 100% 40px,
    100% 14px,
    /* 阴影高度 14px，轻微的阴影 */ 100% 14px;

  background-repeat: no-repeat;

  /* === 魔法所在 === */
  /* local: 背景随内容滚动 (遮罩层) */
  /* scroll: 背景固定在视口 (阴影层) */
  background-attachment: local, local, scroll, scroll;
}
/* === 修改这里：让滚动条始终可见 === */

/* 1. 滚动条整体宽度 */
.custom-scrollbar::-webkit-scrollbar {
  width: 6px; /* 稍微加宽一点，更易看见 */
}

/* 2. 滚动条滑块 (Thumb) - 核心修改 */
.custom-scrollbar::-webkit-scrollbar-thumb {
  background: #d1d1d1; /* 使用浅灰色，而不是 transparent */
  border-radius: 4px; /* 圆角 */
}

/* 3. 鼠标悬停在滚动条上时加深颜色 */
.custom-scrollbar::-webkit-scrollbar-thumb:hover {
  background: #a8a8a8;
}

/* 4. 滚动条轨道 (Track) - 可选，通常留空透明即可 */
.custom-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}
.nav-group-title {
  font-size: 12px;
  color: #444746;
  margin: 10px 0;
  font-weight: 500;
  height: 18px; /* 给定固定高度，防止消失时塌陷 */
}

.nav-item {
  display: flex;
  align-items: center;
  padding: 0 16px; /* 上下 padding 交给 height 控制更稳 */
  min-height: 48px;
  margin: 0 10px;
  border-radius: 24px;
  color: #1f1f1f;
  text-decoration: none;
  font-size: 14px;
  transition:
    background 0.2s,
    padding 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
  white-space: nowrap;
}

.nav-item:hover {
  background-color: rgba(68, 71, 70, 0.08);
}
.nav-item.active {
  background-color: #c2e7ff;
}
.sidebar.collapsed .nav-item {
  text-align: center;
}

.nav-icon {
  width: 24px;
  height: 24px;
  flex-shrink: 0;
}
.nav-text {
  margin-left: 12px;
}

/* --- 底部信息 --- */
.bottom-area {
  margin-top: auto;
  padding-bottom: 20px;
}

.location-tag {
  margin-top: 10px;
  padding-left: 24px;
  height: 20px;
  font-size: 11px;
  color: #888;
  display: flex;
  align-items: center;
  margin-left: 0;
  /* 即使收缩了，容器还在，只是 opacity 为 0 */
  transition: opacity 0.2s;
}

.dot {
  width: 6px;
  height: 6px;
  background: #558fc5;
  border-radius: 50%;
  margin-right: 6px;
  flex-shrink: 0;
}
.sidebar.collapsed .dot {
  /* 收缩时连点也隐藏，保持整洁 */
  opacity: 0;
  transition: opacity 0.2s;
}
.sidebar.collapsed .location-tag {
  pointer-events: none;
}

/* --- 右侧内容  --- */
.main-content {
  flex: 1;
  background: #ffffff;
  border-radius: 24px;
  margin: 12px 12px 12px 0;
  padding: 20px 40px;
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.03);
  position: relative;
  overflow: hidden;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
