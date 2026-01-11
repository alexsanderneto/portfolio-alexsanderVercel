<script setup lang="ts">
// IMPORTANTE: Se o nome do seu arquivo for diferente, mude 'alexsander.jpg' aqui
import myPhoto from '../assets/alexsander.jpg';

const techs: string[] = [
  'Vue.js 3', 'TypeScript', 'Node.js', 
  'PHP (Laravel)', 'Tailwind CSS', 'PostgreSQL', // Adicionei PHP/Laravel na lista também
  'Docker', 'Git'
];
</script>

<template>
  <section 
    id="about" 
    class="section"
    v-motion-slide-visible-once-bottom
    :transition="{ duration: 800, type: 'spring', stiffness: 100 }"
  >
    <h3 class="section-title">Sobre Mim</h3>
    
    <div class="about-grid">
      <div 
        class="image-container"
        v-motion-slide-visible-once-bottom
        :transition="{ duration: 800, delay: 200, type: 'spring' }"
      >
        <img :src="myPhoto" alt="Foto de Alexsander Neto" class="profile-pic" />
        <div class="img-frame"></div>
      </div>

      <div class="text">
        <p>
          Sou um desenvolvedor apaixonado por tecnologia e resolução de problemas. 
          Com foco em desenvolvimento web moderno, crio aplicações escaláveis e 
          de alta performance que entregam valor real aos usuários.
        </p>
        <p>
          Especialista na união entre a robustez do backend com <strong>PHP/Laravel</strong> e 
          a interatividade do frontend com <strong>Vue.js</strong> e seu ecossistema.
        </p>
        <p>
          Sempre busco me manter atualizado com as melhores práticas de mercado,
          como Clean Code e Arquitetura de Software.
        </p>
        
        <div class="tech-stack">
          <h4>Tecnologias que utilizo:</h4>
          <div class="tags">
            <span v-for="tech in techs" :key="tech" class="tech-badge">
              {{ tech }}
            </span>
          </div>
        </div>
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
.section-title::before { content: "01."; color: var(--primary); font-family: monospace; font-size: 1.5rem; margin-right: 0.5rem; }

/* Layout de Grid para duas colunas */
.about-grid {
  display: grid;
  grid-template-columns: 2fr 3fr; /* Foto ocupa 2 partes, texto ocupa 3 partes */
  gap: 4rem;
  align-items: center; /* Centraliza verticalmente */
}

/* Estilos da Imagem */
.image-container {
  position: relative;
  max-width: 350px; /* Limita o tamanho da foto */
  margin: 0 auto; /* Centraliza se sobrar espaço */
}

.profile-pic {
  width: 100%;
  height: auto;
  border-radius: 12px; /* Bordas arredondadas */
  position: relative;
  z-index: 2;
  filter: grayscale(100%) contrast(1.1); /* Efeito preto e branco estiloso */
  transition: filter 0.3s ease, transform 0.3s ease;
  box-shadow: 0 20px 40px -10px rgba(0,0,0,0.5);
}

/* Efeito ao passar o mouse na foto: fica colorida e move um pouco */
.image-container:hover .profile-pic {
  filter: grayscale(0%) contrast(1);
  transform: translate(-5px, -5px);
}

/* Borda decorativa atrás da foto */
.img-frame {
  position: absolute;
  top: 20px;
  left: 20px;
  width: 100%;
  height: 100%;
  border: 2px solid var(--primary);
  border-radius: 12px;
  z-index: 1;
  transition: transform 0.3s ease;
}
.image-container:hover .img-frame {
  transform: translate(5px, 5px); /* Move a borda para o lado oposto */
}

/* Estilos do Texto */
.text p { margin-bottom: 1.5rem; color: #94a3b8; line-height: 1.7; }
.text strong { color: var(--primary); }
.tech-stack h4 { margin-bottom: 1rem; font-size: 1rem; color: #e2e8f0; }
.tags { display: flex; flex-wrap: wrap; gap: 0.8rem; }
.tech-badge {
  background: rgba(66, 184, 131, 0.1);
  color: var(--primary);
  padding: 0.5rem 1rem;
  border-radius: 4px;
  font-size: 0.85rem;
  font-family: monospace;
  border: 1px solid rgba(66, 184, 131, 0.2);
}

/* Responsividade para celular */
@media (max-width: 768px) {
  .about-grid {
    grid-template-columns: 1fr; /* Vira uma coluna só */
    gap: 3rem;
    text-align: center;
  }
  .image-container {
    max-width: 250px; /* Foto menor no celular */
    margin-bottom: 2rem;
  }
  .tech-stack h4 { text-align: left; }
  .tags { justify-content: center; }
  .section-title::after { display: none; } /* Remove a linha no mobile para limpar o visual */
}
</style>