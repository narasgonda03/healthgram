import { AxiosError, AxiosRequestConfig, AxiosResponse } from 'axios';
import { AxiosConfig } from '../config/axios';

const mainBaseURL = process.env.NEXT_PUBLIC_MAIN_API_URL;
// Remove AxiosConfigProps from here. Use the one from axios.ts
export class EditProfileService {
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
    baseURL: mainBaseURL,
    onRequest: EditProfileService.handleRequest,
    onResponse: EditProfileService.handleResponse,
    onError: EditProfileService.handleError,
  }).get();

  static async getProfile(params?: any) {
    try {
      const response = await this.client.get('/api/home/healthgram/profile', {
        params,
      });
      return response.data?.data ?? response.data;
    } catch (error) {
      console.error('EditProfile getProfile error:', error);
      throw new Error('Failed to get profile');
    }
  }

  static async updateProfile(payload: any) {
    try {
      const response = await this.client.put(
        '/api/home/user/profile/edit',
        payload
      );
      return response.data?.data ?? response.data;
    } catch (error) {
      console.error('EditProfile updateProfile error:', error);
      throw new Error('Failed to update profile');
    }
  }
}
