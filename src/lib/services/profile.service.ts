import { AxiosConfig } from '../config/axios';
import { AxiosError, AxiosRequestConfig, AxiosResponse } from 'axios';

export class ProfileService {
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
    onRequest: ProfileService.handleRequest,
    onResponse: ProfileService.handleResponse,
    onError: ProfileService.handleError,
  }).get();

  static async getMyStats() {
    try {
      const response = await this.client.get('/api/healthgram/myStats');
      return response.data;
    } catch (error) {
      console.error('Failed to fetch my stats:', error);
      throw new Error('Failed to fetch my stats');
    }
  }
}
