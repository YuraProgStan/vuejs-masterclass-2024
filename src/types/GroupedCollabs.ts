import type { TUserEntity } from "@/modules/auth/types/registr-entity.type"

export type Collabs = TUserEntity[]
export type TGroupedCollabs = {
  [key: string]: Collabs
}
