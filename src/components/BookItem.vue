<template>
  <div class="wrapper">
    <div v-if="book">
      <Button icon="pi pi-arrow-left" label="Назад" text @click="$router.back()" class="mb-4"/>
      <div class="book-layout">
        <div class="book-image">
          <img v-if="book.link" :src="book.link" alt="Обложка"/>
          <div v-else class="no-image">
            <span class="pi pi-image"/>
          </div>
        </div>
        <div class="book-info">
          <h2>{{ book.title }}</h2>
          <table class="info-table">
            <tbody>
              <tr>
                <td class="info-label">Автор</td>
                <td>{{ book.author }}</td>
              </tr>
              <tr>
                <td class="info-label">Жанр</td>
                <td>{{ book.genre }}</td>
              </tr>
              <tr>
                <td class="info-label">Дата издания</td>
                <td>{{ book.date }}</td>
              </tr>
            </tbody>
          </table>
          <p v-if="book.description" class="description">{{ book.description }}</p>
        </div>
      </div>
    </div>
    <div v-else class="not-found">
      <span class="pi pi-exclamation-circle"/>
      <p>Книга не найдена.</p>
    </div>
  </div>
</template>

<script>
import Button from 'primevue/button';
import axios from 'axios';

const backendUrl = import.meta.env.VITE_BACKEND_URL;

export default {
  components: { Button },
  data() {
    return {
      book: null,
    }
  },
  async mounted() {
    try {
      const res = await axios.get(backendUrl + '/books/' + this.$route.params.id)
      this.book = res.data
    } catch (err) {
      console.error('Ошибка загрузки книги:', err)
    }
  },
}
</script>

<style scoped>
.wrapper {
  padding: 24px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.book-layout {
  display: flex;
  gap: 32px;
  max-width: 800px;
  width: 100%;
}

.book-image img {
  width: 180px;
  border-radius: 6px;
  object-fit: cover;
  box-shadow: 0 2px 12px rgba(0,0,0,0.12);
}

.no-image {
  width: 180px;
  height: 240px;
  border: 1px solid var(--p-inputtext-border-color, #d1d5db);
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.no-image .pi {
  font-size: 3rem;
  opacity: 0.3;
}

.book-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.book-info h2 {
  margin: 0;
  font-size: 1.4rem;
  font-weight: 700;
}

.info-table {
  border-collapse: collapse;
  width: 100%;
}

.info-table td {
  padding: 6px 12px 6px 0;
  font-size: 0.92rem;
  border-bottom: 1px solid var(--p-inputtext-border-color, #e5e7eb);
}

.info-label {
  font-weight: 600;
  text-transform: uppercase;
  font-size: 0.78rem;
  letter-spacing: 0.04em;
  white-space: nowrap;
  width: 130px;
}

.description {
  font-size: 0.9rem;
  line-height: 1.6;
  opacity: 0.75;
}

.not-found {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  opacity: 0.5;
  margin-top: 60px;
}

.not-found .pi {
  font-size: 2.5rem;
}
</style>
