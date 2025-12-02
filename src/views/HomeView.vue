<template>
  <div class="home-view">
    <div class="hero-section">
      <h1>Welcome to Blog Platform</h1>
      <p>A place where anyone can share their thoughts and ideas</p>
      <div class="hero-actions">
        <router-link to="/articles" class="btn btn-primary">
          Browse Articles
        </router-link>
        <router-link v-if="!isAuthenticated" to="/register" class="btn btn-secondary">
          Start Writing
        </router-link>
        <router-link v-else to="/write" class="btn btn-secondary">
          Write Article
        </router-link>
      </div>
    </div>

    <div class="featured-section">
      <h2>Featured Articles</h2>
      <div v-if="loading" class="loading">
        <el-skeleton :rows="3" animated />
      </div>
      <div v-else-if="articles.length === 0" class="no-articles">
        <p>No articles yet. Be the first to write!</p>
      </div>
      <div v-else class="articles-grid">
        <ArticleCard
          v-for="article in articles"
          :key="article.id"
          :article="article"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useAuthStore } from '@/stores/auth'
import ArticleCard from '@/components/articles/ArticleCard.vue'
import { getArticles } from '@/api/articles'

const authStore = useAuthStore()
const articles = ref([])
const loading = ref(true)

const isAuthenticated = computed(() => authStore.isAuthenticated)

onMounted(async () => {
  try {
    const response = await getArticles({ featured: true, limit: 6 })
    articles.value = response.data
  } catch (error) {
    console.error('Failed to fetch articles:', error)
  } finally {
    loading.value = false
  }
})
</script>

<style scoped>
.home-view {
  padding: 2rem 0;
}

.hero-section {
  text-align: center;
  padding: 4rem 1rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 10px;
  margin-bottom: 3rem;
}

.hero-section h1 {
  font-size: 2.5rem;
  margin-bottom: 1rem;
}

.hero-section p {
  font-size: 1.2rem;
  margin-bottom: 2rem;
  opacity: 0.9;
}

.hero-actions {
  display: flex;
  gap: 1rem;
  justify-content: center;
}

.btn {
  padding: 0.8rem 2rem;
  border-radius: 5px;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.3s;
}

.btn-primary {
  background-color: white;
  color: #667eea;
}

.btn-primary:hover {
  background-color: #f8f9fa;
  transform: translateY(-2px);
}

.btn-secondary {
  background-color: transparent;
  color: white;
  border: 2px solid white;
}

.btn-secondary:hover {
  background-color: white;
  color: #667eea;
  transform: translateY(-2px);
}

.featured-section h2 {
  text-align: center;
  margin-bottom: 2rem;
  font-size: 2rem;
}

.articles-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 2rem;
}

.loading, .no-articles {
  text-align: center;
  padding: 3rem;
  color: #666;
}
</style>