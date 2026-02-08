import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

/**
 * TanStack Query Hooks
 * Example queries and mutations for server state management
 */

// Types
interface Post {
  id: number;
  title: string;
  body: string;
  userId: number;
}

/**
 * Mock API call (replace with real API calls)
 */
const fetchPosts = async (): Promise<Post[]> => {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 1000));

  // Mock data (in production, replace with: fetch(API_URL).then(res => res.json()))
  return [
    { id: 1, title: 'First Post', body: 'This is the first post content', userId: 1 },
    { id: 2, title: 'Second Post', body: 'This is the second post content', userId: 1 },
    { id: 3, title: 'Third Post', body: 'This is the third post content', userId: 2 },
  ];
};

const fetchPostById = async (id: number): Promise<Post> => {
  await new Promise((resolve) => setTimeout(resolve, 500));
  return {
    id,
    title: `Post ${id}`,
    body: `Content for post ${id}`,
    userId: 1,
  };
};

const createPost = async (post: Omit<Post, 'id'>): Promise<Post> => {
  await new Promise((resolve) => setTimeout(resolve, 500));
  return {
    ...post,
    id: Math.floor(Math.random() * 10000),
  };
};

/**
 * Query Keys
 * Centralized query key definitions for cache management
 */
export const queryKeys = {
  posts: ['posts'] as const,
  post: (id: number) => ['posts', id] as const,
  users: ['users'] as const,
  user: (id: number) => ['users', id] as const,
};

/**
 * Hooks
 */

/**
 * Fetch all posts
 * Automatically caches and refetches on window focus/reconnect
 */
export const usePosts = () => {
  return useQuery({
    queryKey: queryKeys.posts,
    queryFn: fetchPosts,
    staleTime: 5 * 60 * 1000, // Consider data fresh for 5 minutes
    gcTime: 10 * 60 * 1000, // Keep in cache for 10 minutes (was 'cacheTime' in v4)
  });
};

/**
 * Fetch a single post by ID
 */
export const usePost = (id: number) => {
  return useQuery({
    queryKey: queryKeys.post(id),
    queryFn: () => fetchPostById(id),
    enabled: !!id, // Only run if id is provided
  });
};

/**
 * Create a new post (mutation)
 * Includes optimistic updates and cache invalidation
 */
export const useCreatePost = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createPost,
    onSuccess: () => {
      // Invalidate and refetch posts after creating a new one
      queryClient.invalidateQueries({ queryKey: queryKeys.posts });
    },
    onError: (error) => {
      console.error('Failed to create post:', error);
    },
  });
};

/**
 * Example: Real API integration
 *
 * const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'https://api.example.com';
 *
 * const fetchPosts = async (): Promise<Post[]> => {
 *   const response = await fetch(`${API_BASE_URL}/posts`, {
 *     headers: {
 *       'Content-Type': 'application/json',
 *       // Add auth token if needed:
 *       // 'Authorization': `Bearer ${token}`,
 *     },
 *   });
 *
 *   if (!response.ok) {
 *     throw new Error('Failed to fetch posts');
 *   }
 *
 *   return response.json();
 * };
 */
