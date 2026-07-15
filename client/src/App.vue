<template>
  <AppLayout>
    <router-view v-slot="{ Component }">
      <UiTransition :preset="getRandomPreset()" mode="out-in">
        <component :is="Component" />
      </UiTransition>
    </router-view>
  </AppLayout>
</template>

<script setup lang="ts">
import AppLayout from '@/layouts/AppLayout.vue'
import UiTransition from '@/components/ui/UiTransition.vue'

type TransitionPreset =
  | 'fade'
  | 'slide'
  | 'scale'
  | 'slide-up'
  | 'slide-down'
  | 'slide-left'
  | 'slide-right'

const getRandomPreset = (): TransitionPreset => {
  const presets: TransitionPreset[] = [
    'fade',
    'slide',
    'scale',
    'slide-up',
    'slide-down',
    'slide-left',
    'slide-right',
  ]
  return presets[Math.floor(Math.random() * presets.length)]
}
</script>

<style scoped></style>
