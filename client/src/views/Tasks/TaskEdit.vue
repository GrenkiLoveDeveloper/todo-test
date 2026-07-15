<template>
  <q-page>
    <TaskForm :id="props.id" />
  </q-page>
</template>

<script setup lang="ts">
import TaskForm from '@/modules/tasks/components/TaskForm.vue';

const props = defineProps<{
  id?: number;
}>();
</script>

<style scoped></style>
