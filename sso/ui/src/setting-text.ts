import { WippyVueElement, define, lazyVueConfig } from '@wippy-fe/webcomponent-vue'
interface SettingText { key: string, title?: string | null, description?: string | null }

// titleOf is a setting's declared title, or its key in readable form.
export function titleOf(s: SettingText): string {
  if (s.title) return s.title
  const words = s.key.replace(/[._\-\s]+/g, ' ').trim()
  return words.charAt(0).toUpperCase() + words.slice(1)
}

// hintOf is the description shown below a setting, unless it only repeats the title.
export function hintOf(s: SettingText): string {
  return s.description && s.description !== titleOf(s) ? s.description : ''
}
