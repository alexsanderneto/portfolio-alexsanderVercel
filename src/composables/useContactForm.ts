// src/composables/useContactForm.ts
import { ref } from 'vue';
import emailjs from '@emailjs/browser';

interface ContactForm {
  name: string;
  email: string;
  message: string;
}

export function useContactForm() {
  const loading = ref(false);
  
  // Usaremos uma Promise para retornar sucesso ou erro para quem chamar a função
  const sendEmail = async (form: ContactForm) => {
    loading.value = true;
    
    try {
      await emailjs.send(
        import.meta.env.VITE_EMAIL_SERVICE_ID,
        import.meta.env.VITE_EMAIL_TEMPLATE_ID,
        {
          from_name: form.name,
          from_email: form.email,
          message: form.message
        },
        import.meta.env.VITE_EMAIL_PUBLIC_KEY
      );
      return { success: true };
    } catch (error) {
      console.error('Erro EmailJS:', error);
      return { success: false, error };
    } finally {
      loading.value = false;
    }
  };

  return {
    loading,
    sendEmail
  };
}