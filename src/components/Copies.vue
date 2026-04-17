<template>
  <DataTable
    :value="copies"
    :lazy="true"
    :loading="dataStore.loading"
    :paginator="true"
    :rows="perpage"
    :rowsPerPageOptions="[2, 5, 10]"
    :totalRecords="copies_total"
    @page="onPageChange"
    responsiveLayout="scroll"
    :first="offset"
  >
    <Column field="id" header="№"/>
    <Column field="book_id" header="Книга ID">
      <template #body="{ data }">
        <router-link :to="`/items/${data.book_id}`">{{ data.book_id }}</router-link>
      </template>
    </Column>
    <Column field="integrity" header="Целостность">
      <template #body="{ data }">{{ data.integrity ? 'Да' : 'Нет' }}</template>
    </Column>
    <Column field="in_stock" header="В наличии">
      <template #body="{ data }">{{ data.in_stock ? 'Да' : 'Нет' }}</template>
    </Column>
    <Column field="library_id" header="Библиотека ID"/>
  </DataTable>
</template>

<script>
import DataTable from 'primevue/datatable';
import Column from 'primevue/column';
import { useDataStore } from '@/stores/datastore';

export default {
  components: { DataTable, Column },
  data() {
    return {
      dataStore: useDataStore(),
      perpage: 5,
      offset: 0,
    }
  },
  computed: {
    copies() {
      return this.dataStore.copies;
    },
    copies_total() {
      return this.dataStore.copies_total;
    },
  },
  mounted() {
    this.dataStore.get_copies();
    this.dataStore.get_copies_total();
  },
  methods: {
    onPageChange(event) {
      this.offset = event.first;
      this.perpage = event.rows;
      this.dataStore.get_copies(this.offset / this.perpage, this.perpage);
    },
  },
}
</script>

<style scoped></style>
