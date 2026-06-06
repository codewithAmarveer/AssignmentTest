export interface Document {
  id: string;
  title: string;
  content: Record<string, unknown> | null; // Tiptap JSON
  owner_id: string;
  created_at: string;
  updated_at: string;
  source?: 'owned' | 'shared'; // set by API list endpoint
}

export interface Share {
  id: string;
  document_id: string;
  shared_with: string;
  permission: 'view' | 'edit';
  created_at: string;
}

export interface UserProfile {
  id: string;
  email: string;
  name: string | null;
}

export interface ApiResponse<T> {
  data: T | null;
  error: string | null;
}
