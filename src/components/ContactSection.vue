
<script setup lang="ts">
import {  reactive } from 'vue';
import { useContactForm } from '../composables/useContactForm'; // Importando a lógica
import ToastNotification from '../ui/ToastNotification.vue';     // Importando a UI

const form = reactive({ name: '', email: '', message: '' });
const { loading, sendEmail } = useContactForm(); // Usando o composable

// Estado local da notificação
const toast = reactive({ show: false, type: 'success' as 'success'|'error', message: '' });

const handleSubmit = async () => {
  if (!form.name || !form.email || !form.message) return;

  const result = await sendEmail(form);

  if (result.success) {
    showToast('success', 'Mensagem enviada com sucesso! Logo entro em contato.');
    form.name = ''; form.email = ''; form.message = '';
  } else {
    showToast('error', 'Ops! Algo deu errado. Tente novamente.');
  }
};

const showToast = (type: 'success'|'error', msg: string) => {
  toast.type = type;
  toast.message = msg;
  toast.show = true;
  setTimeout(() => toast.show = false, 4000); // Some após 4s
};
</script>

<template>
  <section id="contact" class="section">
    <div class="content-wrapper">
      <h3 class="section-title">Vamos conversar?</h3>
      
      <form @submit.prevent="handleSubmit" class="contact-form">
        <div class="form-group">
          <label>Nome</label>
          <input v-model="form.name" type="text" required placeholder="Seu nome" :disabled="loading"/>
        </div>
        <div class="form-group">
          <label>Email</label>
          <input v-model="form.email" type="email" required placeholder="email@exemplo.com" :disabled="loading"/>
        </div>
        <div class="form-group">
          <label>Mensagem</label>
          <textarea v-model="form.message" rows="4" required placeholder="Sua ideia..." :disabled="loading"></textarea>
        </div>

        <button type="submit" class="btn-submit" :disabled="loading">
          <span v-if="loading" class="spinner"></span>
          {{ loading ? 'Enviando...' : 'Enviar Mensagem' }}
        </button>
      </form>
    </div>

    <ToastNotification :show="toast.show" :type="toast.type" :message="toast.message" />
  </section>
</template>

<style scoped>
/* Adicione apenas este CSS extra para o spinner de loading */
.spinner {
  display: inline-block;
  width: 12px; height: 12px;
  border: 2px solid #fff;
  border-radius: 50%;
  border-top-color: transparent;
  animation: spin 1s linear infinite;
  margin-right: 8px;
}
@keyframes spin { to { transform: rotate(360deg); } }

/* Resto do CSS igual ao anterior... */
.section { padding: 6rem 0; }
.content-wrapper { max-width: 600px; margin: 0 auto; }
.contact-form { background: #1e293b; padding: 2rem; border-radius: 10px; }
.form-group { margin-bottom: 1rem; display: flex; flex-direction: column; text-align: left;}
input, textarea { padding: 10px; background: #0f172a; border: 1px solid #334155; color: white; border-radius: 5px; }
.btn-submit { width: 100%; padding: 12px; background: #42b883; color: white; border: none; border-radius: 5px; cursor: pointer; display: flex; justify-content: center; align-items: center;}
.btn-submit:disabled { opacity: 0.6; cursor: not-allowed; }
label { color: #ccc; margin-bottom: 5px; font-size: 0.9rem; }
</style>