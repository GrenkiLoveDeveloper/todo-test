import { ref } from 'vue';
import { useForm } from '@/modules/validation/helpers/form';
import { useRules } from '@/modules/validation/helpers/rules';
import { checkFieldValidate, isEmptyField } from '@/modules/validation/helpers/utilsForm';
import { EnumTaskStatus } from '@/modules/tasks/enums/tasks.enums';
import { useTasksStore } from '@/modules/tasks/stores/tasks.store';
import * as api from '@/modules/tasks/api/tasks.api';
import type { ITaskForm } from '@/modules/tasks/types/tasks';
import router from '@/router';

/** подключение правил валидации */
const { required, minLength, maxLength, isDate, oneOf } = useRules();

const store = useTasksStore();

export const tasksFormService = () => {
  const isSubmitting = ref(false);
  const form = useForm({
    title: {
      value: '',
      validators: {
        required,
        minLength: minLength(3),
        maxLength: maxLength(255),
      },
    },
    description: {
      value: '',
    },
    due_date: {
      value: '',
      validators: {
        isDate,
      },
    },
    status: {
      value: EnumTaskStatus.PENDING,
      validators: {
        required,
        oneOf: oneOf(Object.values(EnumTaskStatus)),
      },
    },
  });

  /**
   * Проверка валидности поля
   * @param fieldName - имя поля
   */
  const isFieldInvalid = (fieldName: string) => {
    return checkFieldValidate(form, fieldName);
  };

  const getReadyData = () => {
    const readyData: Partial<ITaskForm> = {};
    for (const [key, field] of Object.entries(form)) {
      if (!isEmptyField(field.value)) {
        readyData[key as keyof ITaskForm] = field.value;
      }
    }
    return readyData;
  };

  const createTask = async () => {
    isSubmitting.value = true;
    try {
      await api.createTask(getReadyData());
      router.push({ name: 'main' });
    } catch {
    } finally {
      isSubmitting.value = false;
    }
  };

  const updateTask = async (id: number) => {
    isSubmitting.value = true;
    try {
      await api.updateTaskById(id, getReadyData());
      router.push({ name: 'main' });
    } catch {
    } finally {
      isSubmitting.value = false;
    }
  };

  const formSetValues = async (id: number) => {
    const task = await store.getTask(id);

    if (!task) return;
    form.title.value = task.title;
    form.description.value = task.description ?? '';
    form.due_date.value = task.due_date ?? '';
    form.status.value = task.status;
  };

  return {
    isSubmitting,
    form,
    isFieldInvalid,
    getReadyData,
    createTask,
    updateTask,
    formSetValues,
  };
};
