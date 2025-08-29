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
  activityRoute?: any;
  duration?: number;
  elevation?: number;
  typeOfRun?: string;
  tags?: string[];
  perceivedEffort?: number;
  shoes?: string;
}

export class ActivityService {
  private static handleRequest(config: AxiosRequestConfig): AxiosRequestConfig {
    console.log(`Making request to ${config.url} with headers:`);
    return config;
  }

  private static handleResponse(response: AxiosResponse): void {
    console.log(`Received response from ${response.config.url}`);
    console.log('Response data:', response.data);
  }

  private static handleError(error: AxiosError): void {
    console.log('Error during API call', error.message);
    if (error.response?.status === 401) {
      console.log('Unauthorized! Token may need to be refreshed.');
    }
  }

  private static readonly client = new AxiosConfig({
    onRequest: ActivityService.handleRequest,
    onResponse: ActivityService.handleResponse,
    onError: ActivityService.handleError,
  }).get();

  static async createActivity(payload: CreateActivityPayload) {
    try {
      const response = await this.client.post(
        '/api/healthgram/activity/create',
        payload
      );
      return response.data;
    } catch (error) {
      console.error(error);
      throw new Error('Failed to create activity');
    }
  }
}
