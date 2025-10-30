import { AxiosError, AxiosRequestConfig, AxiosResponse } from 'axios';
import { AxiosConfig } from '../config/axios';
import api from '../api/main';

export class AuthService {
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
    onRequest: AuthService.handleRequest,
    onResponse: AuthService.handleResponse,
    onError: AuthService.handleError,
  }).get();

  static async getUserProfile() {
    const response = await api.user.getUserProfile();
    return response;
  }
}
