<script setup lang="ts">
defineProps<{
  show: boolean;
  type: 'success' | 'error';
  message: string;
}>();
</script>

<template>
  <transition name="slide-fade">
    <div v-if="show" :class="['toast', type]">
      <span class="icon">{{ type === 'success' ? '✅' : '❌' }}</span>
      <p>{{ message }}</p>
    </div>
  </transition>
</template>

<style scoped>
.toast {
  position: fixed;
  bottom: 20px;
  right: 20px;
  padding: 1rem 1.5rem;
  border-radius: 8px;
  display: flex;
  align-items: center;
  gap: 10px;
  color: white;
  font-weight: 500;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.3);
  z-index: 9999;
  min-width: 300px;
}

.success { background-color: #10b981; border-left: 5px solid #064e3b; }
.error { background-color: #ef4444; border-left: 5px solid #7f1d1d; }

/* Animações Vue */
.slide-fade-enter-active, .slide-fade-leave-active { transition: all 0.4s ease; }
.slide-fade-enter-from, .slide-fade-leave-to { transform: translateX(20px); opacity: 0; }
</style>