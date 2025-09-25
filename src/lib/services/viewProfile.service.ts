import { AxiosError, AxiosRequestConfig, AxiosResponse } from 'axios';
import { AxiosConfig } from '../config/axios';

export class ViewProfileService {
  private static handleRequest(config: AxiosRequestConfig): AxiosRequestConfig {
    console.log(`Making request to ${config.url}`);
    return config;
  }

  private static handleResponse(response: AxiosResponse): void {
    console.log(`Received response from ${response.config.url}`);
    console.log('Response data:', response.data);
  }

  private static handleError(error: AxiosError): void {
    console.error('Error during API call', error.message);
    if (error.response?.status === 401) {
      console.warn('Unauthorized! Token may need to be refreshed.');
    }
  }

  private static readonly client = new AxiosConfig({
    onRequest: ViewProfileService.handleRequest,
    onResponse: ViewProfileService.handleResponse,
    onError: ViewProfileService.handleError,
  }).get();

  static async getUserProfile(userId: number) {
    try {
      const response = await this.client.get(
        `/api/healthgram/view-profile/${userId}`
      );
      return response.data?.data ?? response.data;
    } catch (error) {
      console.error('getUserProfile error:', error);
      throw new Error('Failed to fetch user profile');
    }
  }
  static async getUserActivities(userId: number, page: number = 1) {
    try {
      const response = await this.client.get(
        `/api/healthgram/activities/user/${userId}?page=${page}`
      );
      return response.data; // This should return the full response with count, next, previous, and data
    } catch (error) {
      console.error('getUserActivities error:', error);
      throw new Error('Failed to fetch activities');
    }
  }
}
