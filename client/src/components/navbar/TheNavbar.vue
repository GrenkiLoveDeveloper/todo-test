<template>
  <q-layout view="lHh Lpr lFf">
    <NavbarHeader @toggle-drawer="toggleLeftDrawer" />
    <NavbarPageDrawer :open="leftDrawerOpen" />

    <q-page-container class="bg-grey-2 main-container overflow-auto">
      <slot />
    </q-page-container>
  </q-layout>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import NavbarHeader from '@/components/navbar/NavbarHeader.vue';
import NavbarPageDrawer from '@/components/navbar/NavbarPageDrawer.vue';

const leftDrawerOpen = ref(true);

const toggleLeftDrawer = () => (leftDrawerOpen.value = !leftDrawerOpen.value);
</script>

<style scoped>
.main-container {
  height: 100vh;
}
</style>
