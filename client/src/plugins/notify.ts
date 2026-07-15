import { Notify } from 'quasar';
import type { QNotifyCreateOptions } from 'quasar';
/**
 * Wrap around default Quasar Notify component.
 *
 * @param type Type of notification (in Quasar allowed types)
 * @param options Message or Quasar options object
 */
const notify = (type: string, options: string | QNotifyCreateOptions) => {
  return typeof options === 'string' ? Notify.create({ type, message: options }) : Notify.create({ ...options, type });
};

export default {
  /**
   * Notification with success type.
   *
   * @param options Message or Quasar options object
   */
  success: (options: string | QNotifyCreateOptions) => {
    notify('positive', options);
  },

  /**
   * Notification with warning type.
   *
   * @param options Message or Quasar options object
   */
  warning: (options: string | QNotifyCreateOptions) => {
    notify('warning', options);
  },

  /**
   * Notification with error type.
   *
   * @param options Message or Quasar options object
   */
  error: (options: string | QNotifyCreateOptions) => {
    notify('negative', options);
  },

  /**
   * Notification with info type.
   *
   * @param options Message or Quasar options object
   */
  info: (options: string | QNotifyCreateOptions) => {
    notify('info', options);
  },
};
