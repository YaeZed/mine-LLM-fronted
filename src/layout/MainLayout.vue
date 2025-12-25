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

      <!-- 3. 导航菜单 -->
      <nav class="nav-menu">
        <!-- 标题也用 opacity 过渡 -->
        <div class="nav-group-title">最近</div>

        <router-link to="/" class="nav-item" active-class="active" title="隐患辨识">
          <svg class="nav-icon" viewBox="0 0 24 24">
            <path
              d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"
              fill="currentColor"
            />
          </svg>
          <span class="nav-text">隐患辨识</span>
        </router-link>

        <router-link to="/report" class="nav-item" active-class="active" title="历史上传">
          <svg class="nav-icon" viewBox="0 0 24 24">
            <path
              d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"
              fill="currentColor"
            />
          </svg>
          <span class="nav-text">历史上传</span>
        </router-link>

        <div class="nav-item" title="知识库">
          <svg class="nav-icon" viewBox="0 0 24 24">
            <path
              d="M4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm16-4H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H8V4h12v12zM10 9h8v2h-8zm0 3h4v2h-4zm0-6h8v2h-8z"
              fill="currentColor"
            />
          </svg>
          <span class="nav-text">知识库</span>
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
  width: 72px; /* 收缩后宽度 */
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
}

.nav-group-title {
  font-size: 12px;
  color: #444746;
  margin: 10px 0 5px 24px;
  font-weight: 500;
  height: 18px; /* 给定固定高度，防止消失时塌陷 */
}

.nav-item {
  display: flex;
  align-items: center;
  padding: 0 16px; /* 上下 padding 交给 height 控制更稳 */
  height: 48px;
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
