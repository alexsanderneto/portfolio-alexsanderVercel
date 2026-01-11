<script setup lang="ts">
import NavBar from './components/NavBar.vue';
import HeroSection from './components/HeroSection.vue';
import AboutSection from './components/AboutSection.vue';
import ProjectsSection from './components/ProjectsSection.vue';
import ContactSection from './components/ContactSection.vue';
import WhatsAppButton from './components/WhatsAppButton.vue'; // <--- 1. Importe aqui
</script>

<template>
  
  <div class="app-container">
    <NavBar />
    <main>
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <ContactSection />
    </main>
    
    <WhatsAppButton /> <footer>
      <p>&copy; 2026 Alexsander Neto. Todos os direitos reservados.</p>
    </footer>
  </div>
</template>

<style>
/* ... seus estilos anteriores ... */
body {
  margin: 0;
  font-family: 'Inter', sans-serif;
  background-color: var(--bg-color);
  color: var(--text-color);
  line-height: 1.6;
  
  /* ADICIONE ESTA LINHA: */
  overflow-x: hidden; /* Remove a barra de rolagem lateral causada pelo menu */
}
</style>