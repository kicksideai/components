// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { computed, inject, provide, type ComputedRef, type InjectionKey } from 'vue'

// What a board calls its items: the title of its only kind, or "issue" when it has several.
export interface Noun { one: string, many: string, One: string, a: string }

function plural(word: string) {
  if (/[^aeiou]y$/i.test(word)) return word.slice(0, -1) + 'ies'
  return word + (/(s|x|z|ch|sh)$/i.test(word) ? 'es' : 's')
}

function noun(title: string): Noun {
  // A title in capitals is a name, not a word to lower.
  const one = /^.[A-Z]/.test(title) ? title : title[0].toLowerCase() + title.slice(1)
  return { one, many: plural(one), One: title, a: (/^[aeiou]/i.test(one) ? 'an ' : 'a ') + one }
}

const issue = noun('Issue')

export function nounOf(types: readonly { title: string, plugin?: string }[]): Noun {
  const own = types.filter(type => !type.plugin)
  return own.length === 1 && own[0].title ? noun(own[0].title) : issue
}

const key: InjectionKey<ComputedRef<Noun>> = Symbol('kanban-noun')
export function provideNoun(source: () => Noun | undefined) { provide(key, computed(() => source() ?? issue)) }
export function useNoun(): ComputedRef<Noun> { return inject(key, () => computed(() => issue), true) }
