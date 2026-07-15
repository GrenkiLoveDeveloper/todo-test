import { useForm } from '@/modules/validation/helpers/form';
import { useRules } from '@/modules/validation/helpers/rules';
import { checkFieldValidate } from '@/modules/validation/helpers/utilsForm';

/** подключение правил валидации */
const { required, email, minLength } = useRules();

export const authValidationService = {
  form: useForm({
    email: {
      value: '',
      validators: {
        required,
        email,
      },
    },
    password: {
      value: '',
      validators: {
        required,
        minLength: minLength(5),
      },
    },
  }),

  /**
   * Проверка валидности поля
   * @param fieldName - имя поля
   */
  isFieldInvalid: (fieldName: string) => {
    return checkFieldValidate(authValidationService.form, fieldName);
  },
};
