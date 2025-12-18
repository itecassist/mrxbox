import api from '../api';

export interface Program {
  id: number;
  title: string;
  slug: string;
  description: string;
  image_url?: string;
  duration?: string;
  level?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

// Get all programs
export const getPrograms = async (params?: {
  active?: boolean;
}): Promise<Program[]> => {
  const response = await api.get('/programs', { params });
  return response.data.data || response.data;
};

// Get single program
export const getProgram = async (slug: string): Promise<Program> => {
  const response = await api.get(`/programs/${slug}`);
  return response.data.data || response.data;
};
