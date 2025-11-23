export type TTaskEntity = {
  id: string;
  name: string;
  description: string;
  dueDate: Date;
  projectId: string;
  slug: string;
  status: 'in_progress' | 'completed';
  collaborators: string[]
};