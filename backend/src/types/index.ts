import { Request } from 'express';

export interface AuthRequest extends Request {
  user?: {
    id: string;
    role: 'admin' | 'sales';
  };
}

export interface PaginationQuery {
  page?: string;
  limit?: string;
  status?: string;
  source?: string;
  search?: string;
  sort?: 'latest' | 'oldest';
}
