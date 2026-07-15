<template>
  <q-expansion-item v-if="item.children" :icon="item.icon" :label="item.label">
    <q-list class="q-pl-lg">
      <NavbarMenu v-for="child in item.children" :key="child.label" :item="child" />
    </q-list>
  </q-expansion-item>

  <q-item v-else :to="item.to" active-class="text-weight-bold text-subtitle1">
    <q-item-section avatar>
      <q-icon :name="item.icon" />
    </q-item-section>
    <q-item-section>
      <q-item-label>{{ item.label }}</q-item-label>
    </q-item-section>
  </q-item>
</template>

<script setup lang="ts">
import type { IMenuItem } from '@/data/menu.config';
defineProps<{
  item: IMenuItem;
}>();
</script>

<style scoped></style>
