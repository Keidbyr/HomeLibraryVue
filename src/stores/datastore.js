import { defineStore } from 'pinia';
import axios from 'axios';

const backendUrl = import.meta.env.VITE_BACKEND_URL;

export const useDataStore = defineStore('data', {
  state: () => ({
    books: [],
    books_total: 0,
    copies: [],
    copies_total: 0,
    loading: false,
    errorCode: '',
    errorMessage: '',
  }),

  actions: {
    async get_books(page = 0, perpage = 5) {
      this.errorMessage = ''
      this.loading = true
      try {
        const response = await axios.get(backendUrl + '/books', {
          params: {
            page: page,
            perpage: perpage,
          },
        })
        this.books = Array.isArray(response.data) ? response.data : []
      } catch (error) {
        if (error.response) {
          this.errorMessage = error.response.data.message
          console.log(error)
        } else if (error.request) {
          this.errorMessage = error.message
          console.log(error)
        } else {
          console.log(error)
        }
      } finally {
        this.loading = false
      }
    },

    async get_books_total() {
      this.errorMessage = ''
      try {
        const response = await axios.get(backendUrl + '/books/total')
        this.books_total = parseInt(response.data)
      } catch (error) {
        if (error.response) {
          this.errorMessage = error.response.data.message
          console.log(error)
        } else if (error.request) {
          this.errorMessage = error.message
          console.log(error)
        } else {
          console.log(error)
        }
      }
    },
    async get_copies(page = 0, perpage = 5) {
      this.errorMessage = ''
      this.loading = true
      try {
        const response = await axios.get(backendUrl + '/copies', {
          params: {
            page: page,
            perpage: perpage,
          },
        })
        this.copies = Array.isArray(response.data) ? response.data : []
      } catch (error) {
        if (error.response) {
          this.errorMessage = error.response.data.message
          console.log(error)
        } else if (error.request) {
          this.errorMessage = error.message
          console.log(error)
        } else {
          console.log(error)
        }
      } finally {
        this.loading = false
      }
    },

    async create_book(formData) {
      this.errorMessage = ''
      this.errorCode = ''
      try {
        const response = await axios.post(backendUrl + '/books', formData, {
          headers: {
            'Content-Type': 'multipart/form-data',
            Authorization: 'Bearer ' + localStorage.getItem('token'),
          },
        })
        this.errorCode = response.data.code
        this.errorMessage = response.data.message
      } catch (error) {
        if (error.response) {
          this.errorCode = 11
          this.errorMessage = error.response.data.message
          console.log(error)
        } else if (error.request) {
          this.errorCode = 12
          this.errorMessage = error.message
          console.log(error)
        } else {
          this.errorCode = 11
          console.log(error)
        }
      }
    },

    async create_copy(formData) {
      this.errorMessage = ''
      this.errorCode = ''
      try {
        const response = await axios.post(backendUrl + '/copies', formData, {
          headers: {
            'Content-Type': 'multipart/form-data',
            Authorization: 'Bearer ' + localStorage.getItem('token'),
          },
        })
        this.errorCode = response.data.code
        this.errorMessage = response.data.message
      } catch (error) {
        if (error.response) {
          this.errorCode = 11
          this.errorMessage = error.response.data.message
          console.log(error)
        } else if (error.request) {
          this.errorCode = 12
          this.errorMessage = error.message
          console.log(error)
        } else {
          this.errorCode = 11
          console.log(error)
        }
      }
    },

    async get_copies_total() {
      this.errorMessage = ''
      try {
        const response = await axios.get(backendUrl + '/copies/total')
        this.copies_total = parseInt(response.data)
      } catch (error) {
        if (error.response) {
          this.errorMessage = error.response.data.message
          console.log(error)
        } else if (error.request) {
          this.errorMessage = error.message
          console.log(error)
        } else {
          console.log(error)
        }
      }
    },
  },
})
