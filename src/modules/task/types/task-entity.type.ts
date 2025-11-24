import type { TProjectEntity } from "@/modules/project/types/project-entity.type";

export type TTaskEntity = {
  id: string;
  name: string;
  description: string;
  dueDate: Date;
  projectId: string;
  projects: TProjectEntity;
  slug: string;
  status: 'in_progress' | 'completed';
  collaborators: string[]
};