import api from '../api';

export interface Post {
  id: number;
  title: string;
  slug: string;
  content: string;
  excerpt?: string;
  featured_image_url?: string;
  author?: string;
  published_at?: string;
  status: 'draft' | 'published' | 'scheduled';
  created_at: string;
  updated_at: string;
}

export interface PaginatedPosts {
  data: Post[];
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
}

// Get all posts
export const getPosts = async (params?: {
  page?: number;
  per_page?: number;
  status?: string;
}): Promise<PaginatedPosts> => {
  const response = await api.get('/posts', { params });
  return response.data;
};

// Get single post
export const getPost = async (slug: string): Promise<Post> => {
  const response = await api.get(`/posts/${slug}`);
  return response.data.data || response.data;
};
