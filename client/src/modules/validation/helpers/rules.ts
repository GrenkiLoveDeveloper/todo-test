import { defineStore } from 'pinia';

export interface IRules {
  required: (val: unknown) => boolean;
  isNoEmptyHtml: (val: unknown) => boolean;
  minLength: (num: number) => (val: unknown) => boolean;
  email: (val: unknown) => boolean;
  maxLength: (num: number) => (val: unknown) => boolean;
  isNumber: (val: unknown) => boolean;
  isDate: (val: unknown) => boolean;
  oneOf: (data: Array<string | number>) => (val: unknown) => boolean;
  isUnique: (data: Array<object | string | number>) => (val: unknown) => boolean;
  isSlug: (val: unknown) => boolean;
  isLink: (val: unknown) => boolean;
  isMultipleOf: (num: number) => (val: unknown) => boolean;
}

/**
 * Возвращает сообщение об ошибке валидации
 *
 * @param validatorName {string}
 * @returns {string}
 */
export const getErrorMessage = (validatorName: string): string => {
  const messages: { [key: string]: string } = {
    required: 'Это поле обязательно для заполнения',
    isNoEmptyHtml: 'Это поле обязательно для заполнения',
    minLength: 'Строка слишком короткая',
    email: 'Некорректный email адрес',
    maxLength: 'Строка слишком длинная',
    isNumber: 'Должно быть числом',
    isDate: 'Введите корректную дату',
    oneOf: 'Недопустимое значение',
    isUnique: 'Значение должно быть уникальным',
    isSlug: 'Разрешены только латиница, цифры и дефисы',
    isLink: 'Введите корректную ссылку (например: /contact или https://example.com)',
    isMultipleOf: 'Значение должно быть кратным указанному числу',
  };
  return messages[validatorName] || 'Ошибка валидации.';
};

export const useRules = defineStore('rules', (): IRules => {
  /**
   * Обязательное поле
   *
   * @param val
   * @returns
   */
  const required = (val: unknown): boolean => {
    switch (typeof val) {
      case 'string':
        return !!val && val.length > 0;
      case 'object':
        if (Array.isArray(val)) {
          return val.length > 0;
        }
        return val !== null && Object.keys(val).length > 0;
      case 'number':
        return !isNaN(val);
      case 'boolean':
        return val === true;
      default:
        return !!val;
    }
  };

  /**
   * Проверка кратности числа
   *
   * @param num
   */
  const isMultipleOf =
    (num: number) =>
    (val: unknown): boolean => {
      if (val === null || val === undefined || val === '') return true;
      const number = Number(val);
      return !isNaN(number) && number % num === 0;
    };

  /**
   *
   * @param val
   * @returns
   */
  const isLink = (val: unknown): boolean => {
    if (val === null || val === '') return true;
    if (typeof val !== 'string') return false;
    // Проверка относительного пути: /contact, /about
    if (val.startsWith('/')) {
      return /^\/[a-zA-Z0-9\-_/]*$/.test(val);
    }
    // Проверка абсолютного URL: https://example.com, http://example.com
    try {
      new URL(val);
      return true;
    } catch {
      return false;
    }
  };

  /**
   * Проверка на наличие пустоты в html тегах
   *
   * @param val
   * @returns
   */
  const isNoEmptyHtml = (val: unknown): boolean =>
    typeof val === 'string' && val.replace(/<\/?[^>]+>/gi, '').length > 0;

  /**
   * Минимальная длина строки
   *
   * @param num
   */
  const minLength =
    (num: number) =>
    (val: unknown): boolean =>
      typeof val === 'string' && (val === '' || val.length >= num);

  /**
   * Максимальная длина строки
   *
   * @param num
   */
  const maxLength =
    (num: number) =>
    (val: unknown): boolean =>
      val == null || (typeof val === 'string' && val.length <= num);

  /**
   * Проверка на валидность email
   *
   * @param val
   * @returns
   */
  const email = (val: unknown): boolean => typeof val === 'string' && (val === '' || /\S+@\S+\.\S+/.test(val));

  /**
   * Проверка на валидный url
   *
   * @param val
   * @returns
   */
  const isSlug = (val: unknown): boolean => {
    if (typeof val !== 'string') return false;

    const slug = val.toLowerCase();

    if (slug.trim() === '') return true;

    return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug);
  };

  /**
   * Проверка значения на принадлежность к `number`
   *
   * @param val
   */
  const isNumber = (val: unknown): boolean => !isNaN(Number(val));

  /**
   * Проверка на корректную дату (пустое значение допустимо)
   *
   * @param val
   */
  const isDate = (val: unknown): boolean => {
    if (val === null || val === undefined || val === '') return true;
    return typeof val === 'string' && !isNaN(Date.parse(val));
  };

  /**
   * Проверка на принадлежность значения списку допустимых
   *
   * @param data
   */
  const oneOf =
    (data: Array<string | number>) =>
    (val: unknown): boolean =>
      data.some(item => item === val);

  /**
   * Проверка на уникальность значения в массиве
   *
   * @param data
   */
  const isUnique =
    (data: Array<object | string | number>) =>
    (val: unknown): boolean =>
      !data.some(item => item === val);

  return {
    required,
    minLength,
    isNoEmptyHtml,
    email,
    maxLength,
    isNumber,
    isDate,
    oneOf,
    isUnique,
    isSlug,
    isLink,
    isMultipleOf,
  };
});
