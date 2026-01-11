<script setup lang="ts">
import { ref } from 'vue';

interface Project {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  link: string;
}

const projects = ref<Project[]>([
  {
    id: 1,
    title: 'Dashboard Analítico',
    description: 'Painel administrativo SPA com gráficos em tempo real e gestão de usuários.',
    technologies: ['Vue 3', 'TypeScript', 'Chart.js'],
    link: 'https://github.com/alexsanderneto'
  },
  {
    id: 2,
    title: 'E-commerce API',
    description: 'API RESTful completa para loja virtual com integração de pagamentos.',
    technologies: ['Node.js', 'Express', 'MongoDB'],
    link: 'https://github.com/alexsanderneto'
  },
  {
    id: 3,
    title: 'Agência NeroDigital',
    description: 'Website institucional focado em conversão e performance.',
    technologies: ['HTML5', 'Sass', 'JavaScript', 'WordPress'],
    link: 'https://agencianerodigital.com.br/'
  }
]);
</script>

<template>
  <section id="projects" class="section">
    <h3 class="section-title">Projetos em Destaque</h3>
    <div class="projects-grid">
      <div v-for="project in projects" :key="project.id" class="project-card">
        <div class="card-header">
          <div class="folder-icon">📂</div>
          <a :href="project.link" target="_blank" class="external-link">🔗</a>
        </div>
        <h4>{{ project.title }}</h4>
        <p>{{ project.description }}</p>
        <ul class="tech-list">
          <li v-for="tech in project.technologies" :key="tech">{{ tech }}</li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.section { padding: 6rem 0; }
.section-title { 
  font-size: 2rem; 
  margin-bottom: 3rem; 
  display: flex; 
  align-items: center; 
}
.section-title::after { content: ""; display: block; height: 1px; background: #334155; flex: 1; margin-left: 1.5rem; }
.section-title::before { content: "02."; color: var(--primary); font-family: monospace; font-size: 1.5rem; margin-right: 0.5rem; }

.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
}

.project-card {
  background-color: var(--card-bg);
  padding: 2rem;
  border-radius: 6px;
  transition: transform 0.2s, box-shadow 0.2s;
  display: flex;
  flex-direction: column;
}

.project-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 30px -15px rgba(2, 12, 27, 0.7);
}

.card-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 1.5rem;
  align-items: center;
}

.folder-icon { color: var(--primary); font-size: 2rem; }
.external-link { color: #a8b2d1; text-decoration: none; font-size: 1.2rem; }
.external-link:hover { color: var(--primary); }

h4 { color: #e2e8f0; font-size: 1.4rem; margin: 0 0 1rem 0; }
p { color: #94a3b8; font-size: 0.95rem; margin-bottom: 2rem; flex-grow: 1; }

.tech-list {
  display: flex;
  list-style: none;
  padding: 0;
  margin: 0;
  gap: 1rem;
  font-family: monospace;
  font-size: 0.8rem;
  color: #64748b;
}
</style>