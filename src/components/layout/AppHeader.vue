<template>
  <header class="app-header">
    <div class="header-container">
      <!-- Logo/Brand -->
      <router-link to="/" class="logo">
        <h1>Blog Platform</h1>
      </router-link>

      <!-- Navigation -->
      <nav class="nav-menu">
        <router-link to="/articles">Articles</router-link>
        <router-link to="/write" v-if="isAuthenticated">Write</router-link>
      </nav>

      <!-- User Actions -->
      <div class="user-actions">
        <template v-if="isAuthenticated">
          <el-dropdown>
            <span class="user-dropdown">
              {{ user?.username }}
              <el-icon><arrow-down /></el-icon>
            </span>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item @click="goToProfile">Profile</el-dropdown-item>
                <el-dropdown-item @click="logout">Logout</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </template>
        <template v-else>
          <router-link to="/login" class="login-btn">Login</router-link>
          <router-link to="/register" class="register-btn">Register</router-link>
        </template>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { ArrowDown } from '@element-plus/icons-vue'

const router = useRouter()
const authStore = useAuthStore()

const isAuthenticated = computed(() => authStore.isAuthenticated)
const user = computed(() => authStore.user)

const goToProfile = () => {
  router.push('/profile')
}

const logout = () => {
  authStore.logout()
  router.push('/')
}
</script>

<style scoped>
.app-header {
  background-color: #fff;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  padding: 1rem 0;
}

.header-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo {
  text-decoration: none;
  color: #333;
}

.logo h1 {
  margin: 0;
  font-size: 1.5rem;
}

.nav-menu {
  display: flex;
  gap: 2rem;
}

.nav-menu a {
  text-decoration: none;
  color: #666;
  transition: color 0.3s;
}

.nav-menu a:hover {
  color: #333;
}

.user-actions {
  display: flex;
  gap: 1rem;
  align-items: center;
}

.user-dropdown {
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.login-btn, .register-btn {
  padding: 0.5rem 1rem;
  text-decoration: none;
  border-radius: 4px;
  transition: background-color 0.3s;
}

.login-btn {
  color: #666;
}

.register-btn {
  background-color: #409eff;
  color: white;
}

.register-btn:hover {
  background-color: #79bbff;
}
</style>