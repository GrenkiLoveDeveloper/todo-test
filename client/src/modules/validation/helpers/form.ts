/**
 * Функция для работы с формой и полями
 *
 * Возаращает объект с полями формы и общее свойство valid, указывающее на валидность всей формы
 */
import { computed, reactive } from 'vue';
import { useField } from './field';
import type { IUseFormParams, FormFieldState, FieldState } from '@/modules/validation/types/form';

/**
 * Хук для работы с формой и полями
 *
 * @param init {IUseFormParams}
 * @returns FormFieldState
 */
export const useForm = (init: IUseFormParams): FormFieldState => {
  const form = reactive(
    Object.keys(init).reduce(
      (acc, key) => {
        acc[key] = useField(init[key]);
        return acc;
      },
      {} as Record<string, FieldState>,
    ),
  ) as FormFieldState;

  const validAll = computed(() => {
    return !Object.keys(form).some(key => {
      return (form[key] as FieldState).valid === false;
    });
  });

  const resetTouched = () => {
    Object.keys(form).forEach(key => {
      const field = form[key];
      field.touched = false;
    });
  };

  return {
    ...form,
    validAll,
    resetTouched,
  };
};
