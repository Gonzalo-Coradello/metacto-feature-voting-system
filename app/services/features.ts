import axios from 'axios';
import { Feature, PaginatedResponse } from '../types';

const apiClient = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3000',
});

export const getFeatures = (page = 1, limit = 5) =>
  apiClient
    .get<PaginatedResponse<Feature>>('/features', {
      params: { page, limit },
    })
    .then((res) => res.data);

export const createFeature = (data: { title: string; description?: string }) =>
  apiClient.post<Feature>('/features', data).then((res) => res.data);

export const upvoteFeature = (id: string) =>
  apiClient.patch<Feature>(`/features/${id}/vote`).then((res) => res.data);

