export type TProjectEntity = {
  id: string;
  name: string;
  slug: string;
  status: 'in_progress' | 'completed';
  collaborators: string[]
};