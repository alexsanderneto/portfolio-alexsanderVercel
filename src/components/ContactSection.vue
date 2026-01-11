<!--
<script setup lang="ts">
import { ref } from 'vue';
import emailjs from '@emailjs/browser';

// Interface do Formulário
interface ContactForm {
  name: string;
  email: string;
  message: string;
}

const form = ref<ContactForm>({
  name: '',
  email: '',
  message: ''
});

const loading = ref(false);
const status = ref<'success' | 'error' | null>(null);

const sendEmail = async () => {
  if (!form.value.name || !form.value.email || !form.value.message) return;

  loading.value = true;
  status.value = null;

  try {
    // Usando variáveis de ambiente (Vite)
    // Crie um arquivo .env na raiz com essas chaves
    const serviceID = import.meta.env.VITE_EMAIL_SERVICE_ID || 'demo_service'; 
    const templateID = import.meta.env.VITE_EMAIL_TEMPLATE_ID || 'demo_template';
    const publicKey = import.meta.env.VITE_EMAIL_PUBLIC_KEY || 'demo_key';

    await emailjs.send(
      serviceID, 
      templateID, 
      {
        from_name: form.value.name,
        from_email: form.value.email,
        message: form.value.message
      }, 
      publicKey
    );

    status.value = 'success';
    form.value = { name: '', email: '', message: '' };
  } catch (error) {
    console.error('Erro no envio:', error);
    status.value = 'error';
  } finally {
    loading.value = false;
    setTimeout(() => status.value = null, 5000);
  }
};
</script>

<template>
  <section id="contact" class="section">
    <div class="content-wrapper">
      <h3 class="section-title">Vamos conversar?</h3>
      <p class="subtitle">
        Estou disponível para novos projetos e oportunidades. 
        Mande um oi e vamos construir algo incrível.
      </p>

      <form @submit.prevent="sendEmail" class="contact-form">
        <div class="form-group">
          <label for="name">Nome</label>
          <input type="text" id="name" v-model="form.name" required placeholder="Seu nome" />
        </div>

        <div class="form-group">
          <label for="email">E-mail</label>
          <input type="email" id="email" v-model="form.email" required placeholder="seu@email.com" />
        </div>

        <div class="form-group">
          <label for="message">Mensagem</label>
          <textarea id="message" v-model="form.message" rows="5" required placeholder="Sua mensagem..."></textarea>
        </div>

        <button type="submit" class="btn-submit" :disabled="loading">
          {{ loading ? 'Enviando...' : 'Enviar Mensagem' }}
        </button>

        <transition name="fade">
          <div v-if="status" :class="['feedback', status]">
            {{ status === 'success' ? '✅ Mensagem enviada!' : '❌ Erro ao enviar. Tente mais tarde.' }}
          </div>
        </transition>
      </form>
    </div>
  </section>
</template>

<style scoped>
.section { padding: 6rem 0; margin-bottom: 4rem; }
.content-wrapper { max-width: 600px; margin: 0 auto; text-align: center; }

.section-title { font-size: 2.5rem; margin-bottom: 1rem; color: #e2e8f0; }
.section-title::before { content: "03. "; color: var(--primary); font-family: monospace; font-size: 1.5rem; }

.subtitle { color: #94a3b8; margin-bottom: 3rem; }

.contact-form { text-align: left; background: var(--card-bg); padding: 2.5rem; border-radius: 8px; box-shadow: 0 20px 40px -10px rgba(0,0,0,0.3); }

.form-group { margin-bottom: 1.5rem; display: flex; flex-direction: column; }

label { margin-bottom: 0.5rem; color: #cbd5e1; font-size: 0.9rem; }

input, textarea {
  background: #0f172a;
  border: 1px solid #334155;
  border-radius: 4px;
  padding: 1rem;
  color: #fff;
  font-family: inherit;
  transition: border-color 0.3s;
}

input:focus, textarea:focus { outline: none; border-color: var(--primary); }

.btn-submit {
  width: 100%;
  padding: 1rem;
  background: var(--primary);
  color: #fff;
  border: none;
  border-radius: 4px;
  font-weight: bold;
  cursor: pointer;
  margin-top: 1rem;
  transition: background 0.3s;
}

.btn-submit:hover:not(:disabled) { filter: brightness(1.1); }
.btn-submit:disabled { opacity: 0.7; cursor: not-allowed; }

.feedback { margin-top: 1rem; text-align: center; padding: 0.5rem; border-radius: 4px; font-weight: 500; }
.success { background: rgba(74, 222, 128, 0.1); color: #4ade80; }
.error { background: rgba(248, 113, 113, 0.1); color: #f87171; }

.fade-enter-active, .fade-leave-active { transition: opacity 0.5s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
-->
<script setup lang="ts">
import { ref, reactive } from 'vue';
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