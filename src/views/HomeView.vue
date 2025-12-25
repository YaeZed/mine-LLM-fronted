<template>
  <div class="home-view">
    <div class="header-section">
      <h1>你好，YaeZed！</h1>
      <p>今天我们要检查哪个区域的通风系统？</p>
    </div>

    <div class="result-area">
      <div v-if="!hasResult" class="empty-state">
        <div class="icon-box">📷/➕</div>
        <p>上传井下照片或数据报表，大模型将自动依据《规程》2025版进行分析</p>
      </div>

      <div v-else class="gemini-card">
        <div class="card-header">
          <span class="tag warning">发现隐患</span>
          <span class="timestamp">刚刚</span>
        </div>
        <div class="card-body">
          <h3>局部通风机安装位置异常</h3>
          <p class="ai-text">
            根据图像识别，该风机距离回风口小于 10m。<br />
            <strong>依据：</strong>《煤矿安全规程》第一百八十三条。<br />
            <strong>建议：</strong>请立即调整安装位置，防止循环风。
          </p>
        </div>
      </div>
    </div>

    <div class="bottom-bar-container">
      <div class="input-capsule">
        <button class="upload-btn">➕</button>
        <input
          type="text"
          placeholder="上传照片或输入指令，例如：检查掘进面风筒..."
          v-model="inputText"
          @keyup.enter="startAnalysis"
        />
        <button class="send-btn" @click="startAnalysis">➤</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const inputText = ref('')
const hasResult = ref(false)

const startAnalysis = () => {
  if (!inputText.value) return
  // 模拟开始分析
  hasResult.value = true
  inputText.value = ''
}
</script>

<style scoped>
.home-view {
  max-width: 900px;
  margin: 0 auto;
  padding-bottom: 120px; /* 为底部栏留出空间 */
}

.header-section h1 {
  font-size: 48px;
  background: -webkit-linear-gradient(45deg, #4285f4, #9b72cb);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 10px;
}
.header-section p {
  color: #666;
  font-size: 20px;
}

/* --- 卡片风格 --- */
.empty-state,
.gemini-card {
  background: white;
  border-radius: var(--radius-box);
  padding: 40px;
  margin-top: 40px;
  box-shadow: var(--shadow-soft);
  min-height: 200px;
  transition: transform 0.3s;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border: 2px dashed #e0e0e0;
  color: #888;
}

.icon-box {
  font-size: 40px;
  margin-bottom: 20px;
  opacity: 0.5;
}

/* --- 底部悬浮栏 --- */
.bottom-bar-container {
  position: fixed;
  bottom: 30px;
  left: 280px; /* 避开侧边栏宽度 */
  right: 40px;
  display: flex;
  justify-content: center;
  pointer-events: none; /* 让点击穿透到背景 */
}

.input-capsule {
  pointer-events: auto; /* 恢复点击 */
  background: white; /* 稍微带点半透明也可以 */
  width: 100%;
  max-width: 800px;
  height: 60px;
  border-radius: var(--radius-btn);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  display: flex;
  align-items: center;
  padding: 0 10px;
  border: 1px solid rgba(0, 0, 0, 0.05);
}

.upload-btn,
.send-btn {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: none;
  background: transparent;
  cursor: pointer;
  font-size: 20px;
  color: #555;
  transition: background 0.2s;
}

.upload-btn:hover {
  background: #f0f0f0;
}
.send-btn:hover {
  background: #d3e3fd;
  color: var(--primary-color);
}

.input-capsule input {
  flex: 1;
  border: none;
  outline: none;
  font-size: 16px;
  padding: 0 15px;
  background: transparent;
}

/* 隐患标签 */
.tag.warning {
  background: #fce8e6;
  color: #c5221f;
  padding: 4px 12px;
  border-radius: 6px;
  font-size: 12px;
  font-weight: bold;
}
</style>
