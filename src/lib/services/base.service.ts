import { AxiosError, AxiosRequestConfig, AxiosResponse } from 'axios';
import { AxiosConfig } from '../config/axios';
import { UploadFile } from '../validators/base.schema';
const mainBaseURL = process.env.NEXT_PUBLIC_MAIN_API_URL;

export class BaseService {
  private static handleRequest(config: AxiosRequestConfig): AxiosRequestConfig {
    console.log(`Making request to ${config.url} with headers:`);
    return config;
  }

  private static handleResponse(response: AxiosResponse): void {
    console.log(`Received response from ${response.config.url}`);
    console.log('Response data:', response.data);
  }

  private static handleError(error: AxiosError): void {
    console.log('Error during API call Pranav:', error.message);
    // Example of handling unauthorized errors and refreshing token
    if (error.response?.status === 401) {
      console.log('Unauthorized! Token may need to be refreshed.');
      // Implement token refresh logic here
    }
  }

  private static readonly client = new AxiosConfig({
    baseURL: mainBaseURL,
    onRequest: BaseService.handleRequest,
    onResponse: BaseService.handleResponse,
    onError: BaseService.handleError,
  }).get();

  static async uploadFile(data: UploadFile) {
    const response = await this.client.post('/api/home/upload', data, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });

    return response.data;
  }

  static async uploadProfileImage(formData: UploadFile) {
    const response = await this.client.post(
      '/api/home/upload/profile',
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );
    return response.data;
  }
}
