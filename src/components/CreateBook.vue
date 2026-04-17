<template>
  <div class="form-wrapper">
    <form v-on:submit.prevent="createBook">
      <div class="field">
        <label>Название</label>
        <InputText type="text" v-model="bookTitle" placeholder="Введите название" class="w-full" />
      </div>

      <div class="field">
        <label>Автор</label>
        <InputText type="text" v-model="bookAuthor" placeholder="Введите автора" class="w-full" />
      </div>

      <div class="field-row">
        <div class="field">
          <label>Жанр</label>
          <InputText type="text" v-model="bookGenre" placeholder="Введите жанр" class="w-full" />
        </div>
        <div class="field">
          <label>Дата издания</label>
          <DatePicker
            v-model="bookDate"
            dateFormat="dd.mm.yy"
            placeholder="дд.мм.гггг"
            class="w-full"
            showIcon
            showButtonBar
          />
        </div>
      </div>

      <div class="field">
        <label>Описание</label>
        <Textarea
          v-model="bookDescription"
          placeholder="Введите описание книги"
          rows="3"
          class="w-full"
        />
      </div>

      <div class="field">
        <label>Обложка</label>
        <label
          for="file"
          id="file-label"
          :class="['file-label', { 'file-label--error': fileError }]"
        >
          <span class="pi pi-upload file-icon" />
          <span id="file-text">Выбрать изображение</span>
        </label>
        <input
          type="file"
          hidden
          id="file"
          name="file"
          v-on:change="changeCaption"
          accept="image/*"
        />
        <small v-if="fileError" class="file-error">Выберите изображение</small>
      </div>

      <div v-if="imagePreview" class="preview-wrapper">
        <img :src="imagePreview" alt="Превью" class="preview-img" />
      </div>

      <Button type="submit" label="Создать книгу" icon="pi pi-check" :loading="dataStore.loading" />
    </form>
  </div>
  <Toast position="bottom-right" />
</template>

<script>
import InputText from 'primevue/inputtext'
import Button from 'primevue/button'
import Toast from 'primevue/toast'
import DatePicker from 'primevue/datepicker'
import Textarea from 'primevue/textarea'
import { useDataStore } from '@/stores/datastore.js'

export default {
  name: 'CreateBook',
  components: { InputText, Button, Toast, DatePicker, Textarea },
  data() {
    return {
      dataStore: useDataStore(),
      bookTitle: '',
      bookAuthor: '',
      bookGenre: '',
      bookDate: '',
      bookDescription: '',
      bookImage: null,
      imagePreview: null,
      fileError: false,
    }
  },
  computed: {
    errorMessage() {
      return this.dataStore.errorMessage
    },
    errorCode() {
      return this.dataStore.errorCode
    },
  },
  methods: {
    changeCaption(event) {
      const file = event.target.files[0]
      if (file) {
        document.getElementById('file-text').textContent = file.name
        document.querySelector('#file-label .file-icon').className = 'pi pi-file file-icon'
        this.bookImage = file
        this.imagePreview = URL.createObjectURL(file)
        this.fileError = false
      } else {
        document.getElementById('file-text').textContent = 'Выбрать изображение'
        document.querySelector('#file-label .file-icon').className = 'pi pi-upload file-icon'
        this.bookImage = null
        this.imagePreview = null
      }
    },
    async createBook() {
      if (!this.bookImage) {
        this.fileError = true
        return
      }
      const formData = new FormData()
      formData.append('title', this.bookTitle)
      formData.append('author', this.bookAuthor)
      formData.append('genre', this.bookGenre)
      formData.append(
        'date',
        this.bookDate ? new Date(this.bookDate).toISOString().split('T')[0] : '',
      )
      formData.append('description', this.bookDescription)
      formData.append('file', this.bookImage)
      await this.dataStore.create_book(formData)
      if (this.errorCode > 0)
        this.$toast.add({
          severity: 'error',
          summary: 'Ошибка добавления',
          detail: this.errorMessage,
          life: 4000,
        })
      else
        this.$toast.add({
          severity: 'success',
          summary: 'Книга добавлена',
          detail: this.errorMessage,
          life: 4000,
        })
    },
  },
}
</script>

<style scoped>
.form-wrapper {
  padding: 24px;
  display: flex;
  justify-content: center;
}

form {
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
  max-width: 600px;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 6px;
  flex: 1;
}

.field label {
  font-size: 0.82rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.field-row {
  display: flex;
  gap: 16px;
}

.file-label {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 12px;
  border: 1px solid var(--p-inputtext-border-color, #d1d5db);
  border-radius: var(--p-border-radius, 6px);
  cursor: pointer;
  font-size: 0.9rem;
  transition: border-color 0.2s;
}

.file-label:hover {
  border-color: var(--p-primary-color, #6366f1);
}

.file-label--error {
  border-color: var(--p-red-500, #ef4444);
}

.file-error {
  color: var(--p-red-500, #ef4444);
  font-size: 0.78rem;
}

.file-icon {
  font-size: 1rem;
}

.preview-wrapper {
  display: flex;
}

.preview-img {
  max-height: 180px;
  border-radius: 6px;
  object-fit: cover;
}
</style>
