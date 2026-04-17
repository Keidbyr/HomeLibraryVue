<template>
  <DataTable
    :value="books"
    :lazy="true"
    :loading="dataStore.loading"
    :paginator="true"
    :rows="perpage"
    :rowsPerPageOptions="[2, 5, 10]"
    :totalRecords="books_total"
    @page="onPageChange"
    responsiveLayout="scroll"
    :first="offset"
  >
    <Column field="id" header="№" />
    <Column field="title" header="Название" />
    <Column field="author" header="Автор" />
    <Column field="genre" header="Жанр" />
    <Column header="Изображение">
      <template #body="slotProps">
        <img
          v-if="slotProps.data.link"
          :src="slotProps.data.link"
          alt="Обложка"
          style="width: 60px; height: 80px; object-fit: cover"
        />
        <span v-else>—</span>
      </template>
    </Column>
    <Column header="Действия">
      <template #body="{ data }">
        <router-link :to="`/items/${data.id}`">Просмотр</router-link>
      </template>
    </Column>
    <template #footer>
      <div class="flex justify-end">
        <Button
          @click="this.$router.push('/createBook')"
          icon="pi pi-plus"
          label="Добавить книгу"
        />
      </div>
    </template>
  </DataTable>
</template>

<script>
import DataTable from 'primevue/datatable'
import Column from 'primevue/column'
import Button from 'primevue/button'
import { useDataStore } from '@/stores/datastore'

export default {
  components: { DataTable, Column, Button },
  data() {
    return {
      dataStore: useDataStore(),
      perpage: 5,
      offset: 0,
    }
  },
  computed: {
    books() {
      return this.dataStore.books
    },
    books_total() {
      return this.dataStore.books_total
    },
  },
  mounted() {
    this.dataStore.get_books()
    this.dataStore.get_books_total()
  },
  methods: {
    onPageChange(event) {
      this.offset = event.first
      this.perpage = event.rows
      this.dataStore.get_books(this.offset / this.perpage, this.perpage)
    },
  },
}
</script>

<style scoped></style>
