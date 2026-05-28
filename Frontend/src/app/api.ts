import { Comment, Memory, Privacy, User, UserRole } from './types';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8080';
const TOKEN_KEY = 'memory.authToken';

type ApiResponse<T> = {
  code: number;
  message: string;
  data: T;
};

type Page<T> = {
  content: T[];
};

type AuthResponse = {
  token: string;
};

type MemoryImageUploadResponse = {
  id: number;
  imageUrl: string;
};

export type CreateMemoryInput = {
  title: string;
  content: string;
  address: string;
  city: string;
  country: string;
  privacy: Privacy;
  images: File[];
};

function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

function setToken(token: string) {
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearAuthToken() {
  localStorage.removeItem(TOKEN_KEY);
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getToken();
  const headers = new Headers(options.headers);

  if (!(options.body instanceof FormData) && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const detail = await response.text();
    throw new Error(detail || `Request failed with status ${response.status}`);
  }

  return response.json() as Promise<T>;
}

function unwrap<T>(response: ApiResponse<T>) {
  if (response.code !== 0) {
    throw new Error(response.message || 'API returned an error');
  }
  return response.data;
}

function withMemoryDefaults(memory: Memory): Memory {
  return {
    ...memory,
    privacy: memory.privacy ?? Privacy.PUBLIC,
    images: memory.images ?? [],
    commentsCount: memory.commentsCount ?? 0,
  };
}

export const api = {
  hasToken() {
    return Boolean(getToken());
  },

  async login(email: string, password: string) {
    const auth = await request<AuthResponse>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    setToken(auth.token);
    return this.getCurrentUser();
  },

  async register(email: string, fullName: string, phoneNumber: string, password: string) {
    const auth = await request<AuthResponse>('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify({ email, fullName, phoneNumber, password }),
    });
    setToken(auth.token);
    return this.getCurrentUser();
  },

  async getCurrentUser() {
    return unwrap(await request<ApiResponse<User>>('/api/v1/users/me'));
  },

  async getMemories() {
    const page = unwrap(await request<ApiResponse<Page<Memory>>>('/api/v1/memories?page=0&size=50'));
    return page.content.map(withMemoryDefaults);
  },

  async createMemory(input: CreateMemoryInput) {
    const created = unwrap(await request<ApiResponse<Memory>>('/api/v1/memories/create', {
      method: 'POST',
      body: JSON.stringify({
        title: input.title,
        content: input.content,
        address: input.address,
        city: input.city,
        country: input.country,
        privacy: input.privacy,
      }),
    }));

    if (input.images.length > 0) {
      const formData = new FormData();
      input.images.forEach((image) => formData.append('files', image));

      await request<ApiResponse<MemoryImageUploadResponse[]>>(`/api/v1/memories/${created.id}/media`, {
        method: 'POST',
        body: formData,
      });

      return withMemoryDefaults(unwrap(await request<ApiResponse<Memory>>(`/api/v1/memories/${created.id}`)));
    }

    return withMemoryDefaults(created);
  },

  async getComments(memoryId: number) {
    const comments = unwrap(await request<ApiResponse<Comment[]>>(`/api/v1/comment/${memoryId}`));
    return comments.map(normalizeComment);
  },

  async addComment(memoryId: number, content: string, parentId?: number) {
    const comment = unwrap(await request<ApiResponse<Comment>>(`/api/v1/comment/${memoryId}/create`, {
      method: 'POST',
      body: JSON.stringify({ content, parentId }),
    }));
    return normalizeComment(comment);
  },
};

function normalizeComment(comment: Comment): Comment {
  const fallbackUser: User = {
    id: 0,
    email: '',
    fullName: comment.user?.fullName ?? comment.fullName ?? 'Nguoi dung',
    role: UserRole.GUEST,
  };

  return {
    ...comment,
    user: comment.user ?? fallbackUser,
    replies: (comment.replies ?? []).map(normalizeComment),
  };
}
