<template>
  <q-page class="flex flex-center bg-image">
    <AuthForm />
  </q-page>
</template>

<script setup lang="ts">
import AuthForm from '@/modules/auth/AuthForm.vue';
import { useAuthStore } from '@/modules/auth/stores/authStore';
import router from '@/router';

import { onMounted } from 'vue';
const authStore = useAuthStore();

onMounted(() => {
  if (authStore.isAuthenticated) {
    router.push('/');
  }
});
</script>

<style scoped>
.bg-image {
  background-image: linear-gradient(135deg, #7028e4 0%, #e5b2ca 100%);
}
</style>
