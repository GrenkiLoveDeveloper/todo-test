<template>
  <q-drawer v-model="isOpen" :width="drawerWidth" show-if-above bordered class="bg-primary text-white">
    <q-scroll-area class="fit">
      <q-list>
        <NavbarMenu v-for="item in items" :key="item.label" :item="item" />
      </q-list>
    </q-scroll-area>

    <div class="resize-handle" @mousedown="startResize"></div>
  </q-drawer>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import { DEFAULT_DRAWER_MAX, DEFAULT_DRAWER_MIN, DEFAULT_DRAWER_KEY } from '@/data/constants';
import { useResizableDrawer } from '@/composables/useResizableDrawer';
import NavbarMenu from '@/components/navbar/NavbarMenu.vue';

import { menuItems } from '@/data/menu.config';
const props = defineProps<{
  open: boolean;
}>();

const isOpen = ref(props.open),
  items = menuItems;

const { drawerWidth, startResize } = useResizableDrawer({
  minWidth: DEFAULT_DRAWER_MIN,
  maxWidth: DEFAULT_DRAWER_MAX,
  storageKey: DEFAULT_DRAWER_KEY,
});

watch(
  () => props.open,
  newVal => {
    isOpen.value = newVal;
  },
);
</script>

<style scoped>
.resize-handle {
  position: absolute;
  top: 0;
  right: 0;
  width: 6px;
  height: 100%;
  cursor: col-resize;
  background-color: rgba(255, 255, 255, 0.1);
  transition: background-color 0.2s;
}

.resize-handle:hover {
  background-color: rgba(255, 255, 255, 0.3);
}
</style>
