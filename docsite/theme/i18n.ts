import { useI18n } from '@rspress/core/runtime'
import type i18n from '../i18n.json'

// `useI18n` with the theme's own labels, which Rspress's type does not know
export const useText = () => useI18n<typeof i18n>()
