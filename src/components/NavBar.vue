<script setup lang="ts">
import { ref } from 'vue';

const isMenuOpen = ref(false);

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value;
};

// Fechar menu ao clicar em um link
const closeMenu = () => {
  isMenuOpen.value = false;
};
</script>

<template>
  <nav class="navbar">
    <div class="logo">Alexsander<span>.dev</span></div>
    
    <button class="hamburger" @click="toggleMenu" aria-label="Menu">
      <span :class="{ 'open': isMenuOpen }"></span>
      <span :class="{ 'open': isMenuOpen }"></span>
      <span :class="{ 'open': isMenuOpen }"></span>
    </button>

    <ul :class="['nav-links', { 'nav-active': isMenuOpen }]">
      <li><a href="#hero" @click="closeMenu">Início</a></li>
      <li><a href="#about" @click="closeMenu">Sobre</a></li>
      <li><a href="#projects" @click="closeMenu">Projetos</a></li>
      <li><a href="#contact" class="btn-contact" @click="closeMenu">Contato</a></li>
    </ul>
  </nav>
</template>

<style scoped>
.navbar {
  display: flex; justify-content: space-between; align-items: center;
  padding: 1.5rem 2rem; position: sticky; top: 0;
  background: rgba(15, 23, 42, 0.9); backdrop-filter: blur(10px); z-index: 1000;
}
.logo { font-size: 1.5rem; font-weight: bold; color: #fff; }
.logo span { color: #42b883; }

.nav-links { display: flex; gap: 2rem; list-style: none; }
.nav-links a { text-decoration: none; color: #e2e8f0; transition: color 0.3s; }
.nav-links a:hover { color: #42b883; }

/* Botão Contact */
.btn-contact { border: 1px solid #42b883; padding: 0.5rem 1rem; border-radius: 4px; color: #42b883 !important; }
.btn-contact:hover { background: #42b883; color: white !important; }

/* Mobile Styles */
.hamburger { display: none; flex-direction: column; gap: 5px; background: none; border: none; cursor: pointer; }
.hamburger span { width: 25px; height: 3px; background-color: #fff; transition: 0.3s; }

/* Animação do X no menu */
.hamburger span.open:nth-child(1) { transform: rotate(45deg) translate(5px, 6px); }
.hamburger span.open:nth-child(2) { opacity: 0; }
.hamburger span.open:nth-child(3) { transform: rotate(-45deg) translate(5px, -6px); }

@media (max-width: 768px) {
 .hamburger { display: flex; }
  
  .nav-links {
    /* Mude de absolute para FIXED */
    position: fixed; 
    top: 0;          /* Começa do topo da tela */
    right: 0;
    height: 100vh;
    width: 70%;      /* Ou 80% para cobrir mais */
    background-color: #1e293b;
    
    /* Centralizar os itens */
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 2rem;
    
    transform: translateX(100%);
    transition: transform 0.3s ease-in-out;
    box-shadow: -5px 0 15px rgba(0,0,0,0.5);
    z-index: 999; /* Garante que fique acima de tudo */
  }

  .nav-links.nav-active { transform: translateX(0); }
}
</style>