<template>
  <q-card class="no-shadow q-ma-sm" bordered>
    <q-card-section>
      <div class="text-h6 text-grey-8">{{ formTitle }}</div>
    </q-card-section>
    <q-separator></q-separator>
    <q-card-section>
      <q-form class="q-gutter-md" style="max-width: 600px" @submit.prevent="submitTaskForm">
        <q-input
          v-model="form.title.value"
          color="primary"
          filled
          :label="tasksFormLabels.fields.title.label"
          :placeholder="tasksFormLabels.fields.title.placeholder"
          lazy-rules
          :error="isFieldInvalid('title')"
          :error-message="form.title.errors ? form.title.errors.message : false"
          @blur="form.title.blur()"
        />
        <q-input
          v-model="form.description.value"
          color="primary"
          type="textarea"
          filled
          autogrow
          :label="tasksFormLabels.fields.description.label"
          :placeholder="tasksFormLabels.fields.description.placeholder"
        />
        <q-input
          v-model="form.due_date.value"
          color="primary"
          type="date"
          filled
          :label="tasksFormLabels.fields.dueDate.label"
          stack-label
          :error="isFieldInvalid('due_date')"
          :error-message="form.due_date.errors ? form.due_date.errors.message : false"
          @blur="form.due_date.blur()"
        />
        <q-select
          v-model="form.status.value"
          color="primary"
          filled
          :label="tasksFormLabels.fields.status.label"
          :options="TaskStatusOptions"
          emit-value
          map-options
          :error="isFieldInvalid('status')"
          :error-message="form.status.errors ? form.status.errors.message : false"
          @blur="form.status.blur()"
        />
        <div class="q-gutter-sm">
          <q-btn
            type="submit"
            :label="submitLabel"
            color="primary"
            :disabled="!form.validAll"
            :loading="isSubmitting"
            no-caps
          />
          <q-btn :label="tasksFormLabels.buttons.cancel" color="grey-7" flat to="/" no-caps />
        </div>
      </q-form>
    </q-card-section>
  </q-card>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue';
import { tasksFormService } from '@/modules/tasks/services/tasksForm.service';
import { TaskStatusOptions, tasksFormLabels } from '@/modules/tasks/data/tasks.data';

const props = defineProps<{ id?: number }>();

const { form, isFieldInvalid, isSubmitting, createTask, updateTask, formSetValues } = tasksFormService();

const isEdit = computed(() => !!props.id);

const formTitle = computed(() => (isEdit.value ? tasksFormLabels.editTitle : tasksFormLabels.createTitle));

const submitLabel = computed(() => (isEdit.value ? tasksFormLabels.buttons.save : tasksFormLabels.buttons.create));

onMounted(async () => {
  if (props.id) {
    await formSetValues(props.id);
  }
});

const submitTaskForm = async () => {
  if (props.id) {
    await updateTask(props.id);
  } else {
    await createTask();
  }
};
</script>

<style scoped></style>
