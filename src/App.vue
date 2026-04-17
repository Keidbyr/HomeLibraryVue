<template>
  <Menubar :model="items">
    <template #start>
      <img src="@/assets/5540307.png" width="48" alt="Logo" style="border-radius: 8px;" />
    </template>

    <template #item="{ item }">
      <router-link v-if="item.route" :to="item.route" class="nav-link">
        <span :class="item.icon" />
        <span class="nav-label">{{ item.label }}</span>
      </router-link>
    </template>

    <template #end>
      <div class="nav-end">
        <div v-if="isAuthenticated && user" class="user-section">
          <span class="pi pi-user user-icon" />
          <span class="user-name">{{ user.name }}</span>
          <Button @click="logout" label="Выйти" icon="pi pi-sign-out" size="small" severity="secondary" outlined />
        </div>
        <div v-else>
          <form @submit.prevent="login" class="login-form">
            <InputText
              v-model="email"
              type="email"
              id="email"
              required
              placeholder="Email"
              size="small"
              :class="{ 'p-invalid': authError }"
            />
            <div class="password-wrapper">
              <InputText
                v-model="password"
                :type="showPassword ? 'text' : 'password'"
                id="password"
                required
                placeholder="Пароль"
                size="small"
                :class="{ 'p-invalid': authError }"
              />
              <span
                :class="showPassword ? 'pi pi-eye-slash' : 'pi pi-eye'"
                class="toggle-password"
                @click="showPassword = !showPassword"
              />
            </div>
            <Button type="submit" label="Войти" icon="pi pi-sign-in" size="small" />
            <small v-if="authError" class="error-msg">{{ authError }}</small>
          </form>
        </div>
      </div>
    </template>
  </Menubar>

  <router-view></router-view>
</template>

<script>
import { useAuthStore } from '@/stores/authStore'
import Button from 'primevue/button'
import Menubar from 'primevue/menubar'
import InputText from 'primevue/inputtext'

export default {
  components: { Button, Menubar, InputText },
  data() {
    return {
      email: '',
      password: '',
      showPassword: false,
      authStore: useAuthStore(),
      items: [
        {
          label: 'На главную',
          icon: 'pi pi-home',
          route: '/',
        },
        {
          label: 'Книги',
          icon: 'pi pi-book',
          route: '/items',
        },
        {
          label: 'Копии',
          icon: 'pi pi-copy',
          route: '/copies',
        },
      ],
    }
  },
  computed: {
    isAuthenticated() {
      return this.authStore.isAuthenticated
    },
    user() {
      return this.authStore.user
    },
    authError() {
      return this.authStore.errorMessage
    },
  },
  methods: {
    logout() {
      this.authStore.logout()
    },
    login() {
      this.authStore.login({ email: this.email, password: this.password })
    },
  },
  mounted() {
    const token = localStorage.getItem('token')
    if (token) {
      this.authStore.isAuthenticated = true
      this.authStore.getUser()
    }
  },
}
</script>

<style scoped>
.nav-link {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 14px;
  border-radius: 8px;
  text-decoration: none;
  color: inherit;
  font-weight: 500;
  transition: background 0.2s, color 0.2s;
}

.nav-link:hover {
  background: var(--p-primary-100, #e8f0fe);
  color: var(--p-primary-600, #1a73e8);
}

.router-link-active.nav-link {
  background: var(--p-primary-600, #1a73e8);
  color: #fff;
}

.nav-label {
  font-size: 0.9rem;
}

.nav-end {
  display: flex;
  align-items: center;
  padding-right: 8px;
}

.user-section {
  display: flex;
  align-items: center;
  gap: 10px;
}

.user-icon {
  font-size: 1.2rem;
  color: var(--p-primary-600, #1a73e8);
}

.user-name {
  font-weight: 600;
  font-size: 0.9rem;
}

.login-form {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.password-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.toggle-password {
  position: absolute;
  right: 10px;
  cursor: pointer;
  color: #888;
  font-size: 0.85rem;
}

.error-msg {
  color: #e53935;
  font-size: 0.78rem;
  white-space: nowrap;
}
</style>
