<template>
  <q-card :style="cardStyle">
    <q-card-section>
      <div class="text-center q-pt-lg">
        <div class="col text-h6 ellipsis">To-Do List — вход</div>
      </div>
    </q-card-section>
    <q-card-section>
      <q-banner v-if="auth.state.error.message" dense rounded class="bg-red-1 text-negative q-mb-md">
        {{ auth.state.error.message }}
      </q-banner>
      <q-form class="q-gutter-md" @submit.prevent="submitAuthorizationForm">
        <q-input
          v-model="form.email.value"
          color="primary"
          type="email"
          filled
          label="Email"
          placeholder="Введите email"
          lazy-rules
          autocomplete="email"
          required
          :error-message="form.email.errors ? form.email.errors.message : false"
          :error="isFieldInvalid('email')"
          @blur="form.email.blur()"
        />
        <q-input
          v-model="form.password.value"
          color="primary"
          type="password"
          filled
          label="Пароль"
          placeholder="Введите пароль"
          autocomplete="current-password"
          :error="isFieldInvalid('password')"
          :error-message="form.password.errors ? form.password.errors.message : false"
          lazy-rules
          required
          @blur="form.password.blur()"
        />
        <div class="float-right q-ma-md">
          <q-btn type="submit" label="Войти" color="primary" :disabled="!form.validAll" :loading="loading" />
        </div>
      </q-form>
    </q-card-section>
  </q-card>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useQuasar } from 'quasar';
import { useAuthStore } from '@/modules/auth/stores/authStore';
import { authValidationService } from '@/modules/auth/services/authValidation.service';

const { form, isFieldInvalid } = authValidationService;

const $q = useQuasar(),
  auth = useAuthStore();

const loading = ref(false);

const cardStyle = computed(() => {
  return $q.screen.lt.sm ? { width: '80%' } : { width: '30%' };
});

const submitAuthorizationForm = async () => {
  loading.value = true;
  try {
    await auth.login(String(form.email.value), String(form.password.value));
  } finally {
    loading.value = false;
  }
};
</script>
