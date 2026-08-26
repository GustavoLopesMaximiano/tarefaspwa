<template>
  <header class="app-header">
    <h1>Meus gestor de Tarefas!!!!</h1>

    <nav>
      <router-link to="/">Início</router-link>
      <router-link to="/about">Sobre</router-link>

      <button
        class="theme-btn"
        @click="toggleTheme"
        :aria-label="isDarkMode ? 'Ativar modo claro' : 'Ativar modo escuro'"
      >
        {{ isDarkMode ? '☀️' : '🌙' }}
      </button>

      <button
        v-if="authStore.isAuthenticated"
        class="logout-btn"
        @click="handleLogout"
      >
        Sair
      </button>
    </nav>
  </header>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';

const router = useRouter();
const authStore = useAuthStore();

const isDarkMode = ref(false);

function toggleTheme() {
  isDarkMode.value = !isDarkMode.value;

  document.body.classList.toggle('dark-mode', isDarkMode.value);

  localStorage.setItem('darkMode', isDarkMode.value);
}

onMounted(() => {
  const darkMode = localStorage.getItem('darkMode') === 'true';

  isDarkMode.value = darkMode;

  if (darkMode) {
    document.body.classList.add('dark-mode');
  }
});

function handleLogout() {
  authStore.logout();
  router.push('/login');
}
</script>

<style scoped>
.app-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 0;
  border-bottom: 2px solid #4a90d9;
  margin-bottom: 24px;
}

.app-header h1 {
  font-size: 1.4rem;
  color: #4a90d9;
}

nav {
  display: flex;
  align-items: center;
  gap: 16px;
}

nav a {
  text-decoration: none;
  color: var(--text);
  font-weight: 500;
  font-size: 0.9rem;
}

nav a.router-link-active {
  color: #4a90d9;
}

/* Botão de trocar tema */
.theme-btn {
  border: none;
  background: transparent;
  font-size: 1.1rem;
  cursor: pointer;
  padding: 4px;
  border-radius: 6px;
  transition: 0.15s;
}

.theme-btn:hover {
  background-color: rgba(74, 144, 217, 0.15);
  transform: translateY(-2px);
}

.theme-btn:active {
  transform: translateY(2px);
}

.logout-btn {
  padding: 4px 8px;
  background-color: transparent;
  color: var(--text);
  border: 1px solid var(--border);
  border-radius: 6px;
  cursor: pointer;
  transition: 0.15s;
}

.logout-btn:hover {
  background-color: #e74c3c;
  color: white;
  border-color: #e74c3c;
}
</style>