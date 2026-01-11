<script setup lang="ts">
// Importando a imagem que você enviou
import whatsappIcon from '../assets/whatsapp-icone.png';

// Substitua pelo seu número REAL
const phoneNumber = '5591985986399'; 
const message = 'Olá Alexsander! Vi seu portfólio e gostaria de conversar.';

const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
</script>

<template>
  <a 
    :href="whatsappLink" 
    target="_blank" 
    class="whatsapp-btn"
    aria-label="Conversar no WhatsApp"
  >
    <img :src="whatsappIcon" alt="WhatsApp" class="icon-img" />
    
    <span class="tooltip">Fale comigo!</span>
  </a>
</template>

<style scoped>
.whatsapp-btn {
  position: fixed;
  bottom: 30px;
  right: 30px;
  /* Mudei para BRANCO para destacar o ícone verde */
  background-color: #ffffff; 
  width: 60px;
  height: 60px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  /* Sombra mais suave */
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
  z-index: 1000;
  transition: all 0.3s ease;
  cursor: pointer;
  text-decoration: none;
}

.whatsapp-btn:hover {
  transform: scale(1.1);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
}

/* Tamanho do ícone dentro da bolinha */
.icon-img {
  width: 45px; /* Ajustado para preencher bem o botão */
  height: auto;
}

/* Animação de pulso (opcional) */
.whatsapp-btn::before {
  content: "";
  position: absolute;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: #ffffff;
  opacity: 0.3;
  z-index: -1;
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0% { transform: scale(1); opacity: 0.3; }
  70% { transform: scale(1.5); opacity: 0; }
  100% { transform: scale(1); opacity: 0; }
}

/* Tooltip (balãozinho) */
.tooltip {
  position: absolute;
  right: 75px;
  background: white;
  color: #333;
  padding: 5px 12px;
  border-radius: 5px;
  font-size: 0.9rem;
  font-weight: bold;
  white-space: nowrap;
  opacity: 0;
  transform: translateX(10px);
  transition: all 0.3s ease;
  pointer-events: none;
  box-shadow: 0 2px 5px rgba(0,0,0,0.2);
}

.whatsapp-btn:hover .tooltip {
  opacity: 1;
  transform: translateX(0);
}

@media (max-width: 768px) {
  .whatsapp-btn {
    width: 50px;
    height: 50px;
    bottom: 20px;
    right: 20px;
  }
  .icon-img { width: 30px; }
  .tooltip { display: none; }
}
</style>