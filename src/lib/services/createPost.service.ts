import { AxiosError, AxiosRequestConfig, AxiosResponse } from 'axios';
import { AxiosConfig } from '../config/axios';

export interface CreateActivityPayload {
  activityCategory: number;
  title: string;
  description: string;
  visibilityType: 'public' | 'private' | 'followers';
  distance: number;
  steps: number;
  imageLink?: string;
  videoLink?: string;
  startTime: string;
  endTime: string;
  date: string;
  pincode: string;
  locality: string;
  state: string;
  caloriesBurned: number;
  activityRoute: Record<string, unknown>;
}

export interface CreateActivityResponse {
  data: {
    message: string;
    status: string;
  };
}

export class ActivityService {
  private static handleRequest(config: AxiosRequestConfig): AxiosRequestConfig {
    console.log(`➡️ Request: ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  }

  private static handleResponse(response: AxiosResponse): void {
    console.log(`✅ Response from ${response.config.url}`, response.data);
  }

  private static handleError(error: AxiosError): void {
    console.error('❌ API Error:', error.message);
    if (error.response?.status === 401) {
      console.warn('Unauthorized! Token may need to be refreshed.');
    }
  }

  private static readonly client = new AxiosConfig({
    onRequest: ActivityService.handleRequest,
    onResponse: ActivityService.handleResponse,
    onError: ActivityService.handleError,
  }).get();

  static async createActivity(
    payload: CreateActivityPayload
  ): Promise<CreateActivityResponse> {
    try {
      const response = await this.client.post<CreateActivityResponse>(
        '/api/healthgram/activity/create',
        payload
      );
      return response.data;
    } catch (error) {
      console.error('Failed to create activity', error);
      throw new Error('Failed to create activity');
    }
  }
}
