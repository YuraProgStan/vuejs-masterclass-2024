export type TTaskEntity = {
  id: string;
  name: string;
  description: string;
  duedate: Date;
  projectid: string;
  slug: string;
  status: 'in_progress' | 'completed';
  collaborators: string[]
};