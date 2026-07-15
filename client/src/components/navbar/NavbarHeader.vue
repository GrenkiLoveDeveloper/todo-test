<template>
  <q-header elevated>
    <q-toolbar>
      <q-btn flat dense round icon="menu" aria-label="Menu" @click="emit('toggle-drawer')" />
      <q-btn stretch no-caps flat to="/">
        <q-toolbar-title>Todo-List</q-toolbar-title>
      </q-btn>
      <q-space />

      <div class="q-gutter-sm row items-center no-wrap q-mr-md">
        <q-btn color="white" flat dense icon="person" :label="userName">
          <q-menu>
            <div class="row no-wrap q-pa-md">
              <q-btn
                v-close-popup
                color="primary"
                label="Выйти"
                push
                size="sm"
                @click="authStore.logout()"
              />
            </div>
          </q-menu>
        </q-btn>
      </div>
    </q-toolbar>
  </q-header>
</template>

<script setup lang="ts">
import { useAuthStore } from '@/modules/auth/stores/authStore'
import { computed } from 'vue'

const emit = defineEmits<{
  (e: 'toggle-drawer'): void
}>()

const authStore = useAuthStore()

const userName = computed(() => {
  return authStore.state.name ?? ''
})
</script>

<style scoped></style>
