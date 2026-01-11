<script setup lang="ts">
// Definimos os estados inicial e final da animação
const slideUp = {
  initial: { opacity: 0, y: 60 }, // Começa invisível e 60px para baixo
  enter: { 
    opacity: 1, 
    y: 0, 
    transition: { 
      duration: 800, // Duração em ms
      type: 'spring', // Efeito elástico suave
      stiffness: 250,
      damping: 25,
    } 
  },
}
</script>

<template>
  <section id="hero" class="hero">
    <div class="hero-content">
      <span 
        v-motion="slideUp"
        :delay="200"
        class="greeting"
      >Olá, eu sou</span>
      
      <h1 
        v-motion="slideUp"
        :delay="400"
      >Alexsander Neto</h1>
      
      <h2 
        v-motion="slideUp"
        :delay="600"
      >Desenvolvedor Full Stack</h2>
      
      <p 
        v-motion="slideUp"
        :delay="800"
      >
        Especialista em <strong>PHP (Laravel)</strong> e <strong>Vue.js</strong>.
        <br>
        Transformo ideias complexas em soluções web elegantes.
      </p>

      <div 
        v-motion="slideUp"
        :delay="1000"
        class="cta-group"
      >
        <a href="#projects" class="btn-primary">Ver Projetos</a>
        <a href="#contact" class="btn-secondary">Fale Comigo</a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  min-height: 85vh;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding-top: 2rem;
}

.greeting {
  color: var(--primary); /* Verde Vue */
  font-weight: 600;
  letter-spacing: 2px;
  text-transform: uppercase;
  font-size: 0.9rem;
  display: block;
  margin-bottom: 1rem;
}

h1 {
  font-size: 4.5rem;
  line-height: 1.1;
  margin: 0;
  /* Gradiente moderno no texto */
  background: linear-gradient(to right, #ffffff, #94a3b8);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  font-weight: 800;
}

h2 {
  font-size: 2rem;
  color: #94a3b8; /* Slate 400 */
  margin-top: 0.5rem;
  margin-bottom: 2rem;
  font-weight: 400;
}

p {
  max-width: 600px;
  margin: 0 auto 3rem auto;
  color: #cbd5e1; /* Slate 300 */
  font-size: 1.2rem;
  line-height: 1.8;
}

/* Destaque para as tecnologias no texto */
p strong {
  color: var(--primary);
  font-weight: 600;
}

.cta-group {
  display: flex;
  gap: 1rem;
  justify-content: center;
}

.btn-primary {
  background-color: var(--primary);
  color: #fff;
  padding: 0.8rem 2.5rem;
  border-radius: 8px;
  text-decoration: none;
  font-weight: 600;
  transition: transform 0.2s, box-shadow 0.2s;
}

.btn-secondary {
  border: 1px solid #475569;
  background: rgba(30, 41, 59, 0.5);
  color: #fff;
  padding: 0.8rem 2.5rem;
  border-radius: 8px;
  text-decoration: none;
  font-weight: 600;
  transition: border-color 0.2s, background 0.2s;
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 15px -3px rgba(66, 184, 131, 0.2);
}

.btn-secondary:hover {
  border-color: var(--primary);
  background: rgba(66, 184, 131, 0.1);
}

/* Responsividade para celular */
@media (max-width: 768px) {
 /* Diminuir de 3rem para 2.5rem ou 2.2rem */
  h1 { 
    font-size: 2.2rem; 
    line-height: 1.2;
  }
  
  h2 { 
    font-size: 1.2rem; 
    margin-bottom: 1.5rem;
  }
  
  p { 
    font-size: 1rem; 
    padding: 0 1rem; 
    margin-bottom: 2rem;
  }
  
  .cta-group { 
    flex-direction: column; 
    padding: 0 3rem; /* Mais margem lateral nos botões */
    gap: 1rem;
  }
}
</style>