import type { App as AppType } from 'vue'

import { Quasar, Notify, Dialog, Loading, Cookies, LocalStorage, SessionStorage } from 'quasar'
import quasarLang from 'quasar/lang/ru'
import '@quasar/extras/material-icons/material-icons.css'
import 'quasar/src/css/index.sass'

/**
 * Регистрация плагинов
 *
 * @param {AppType} app
 * @returns {void}
 */
export const registerPlugins = (app: AppType): void => {
  app.use(Quasar, {
    plugins: { Notify, Dialog, Loading, Cookies, LocalStorage, SessionStorage },
    config: {
      notify: {
        timeout: 5000,
        position: 'top-right',
      },
    },
    lang: quasarLang,
  })
}
