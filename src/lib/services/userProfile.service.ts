import { AxiosError, AxiosRequestConfig, AxiosResponse } from 'axios';
import { AxiosConfig } from '../config/axios';

export class UserProfileService {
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
    onRequest: UserProfileService.handleRequest,
    onResponse: UserProfileService.handleResponse,
    onError: UserProfileService.handleError,
  }).get();

  static async getProfile(params?: any) {
    try {
      const response = await this.client.get('/api/healthgram/profile', {
        params,
      });
      return response.data?.data ?? response.data;
    } catch (error) {
      console.error('GetProfile error:', error);
      throw new Error('Failed to get profile');
    }
  }
}
