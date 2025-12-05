import type { TTaskEntity } from "@/modules/task/types/task-entity.type";

export type TProjectEntity = {
  id: string;
  name: string;
  description: string;
  slug: string;
  status: 'in_progress' | 'completed';
  collaborators: string[]
  tasks: TTaskEntity[]
};