import api from '../api';

export interface ContactFormData {
  name: string;
  email: string;
  subject?: string;
  message: string;
}

// Submit contact form
export const submitContactForm = async (data: ContactFormData): Promise<{ message: string }> => {
  const response = await api.post('/contact', data);
  return response.data;
};
