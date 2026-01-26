import type { InjectionKey, Ref } from "vue"


export interface TMenuInjectionOptions {
  menuOpen: Ref<boolean>
  toggleMenu: () => void
}
export const menuKey = Symbol() as InjectionKey<TMenuInjectionOptions>
