import api from '../api';

export interface Trainer {
  id: number;
  name: string;
  slug: string;
  bio?: string;
  image_url?: string;
  specialization?: string;
  experience?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

// Get all trainers
export const getTrainers = async (params?: {
  active?: boolean;
}): Promise<Trainer[]> => {
  const response = await api.get('/trainers', { params });
  return response.data.data || response.data;
};

// Get single trainer
export const getTrainer = async (slug: string): Promise<Trainer> => {
  const response = await api.get(`/trainers/${slug}`);
  return response.data.data || response.data;
};
