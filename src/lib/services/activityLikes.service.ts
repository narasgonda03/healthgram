import { AxiosError, AxiosRequestConfig, AxiosResponse } from 'axios';
import { AxiosConfig } from '../config/axios';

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

  static async getActivityLikes(page: number = 1) {
    const response = await this.client.get(
      'api/healthgram/activity-likes/list',
      { params: { page } }
    );
    return response.data;
  }

  static async deleteActivityLike(id: string | number) {
    const response = await this.client.delete(
      `api/healthgram/activity-likes/delete/${id}`
    );
    return response.data;
  }

  static async addActivityLike(data: any) {
    const response = await this.client.post(
      'api/healthgram/activity-likes/add',
      data
    );
    return response.data;
  }
  static async getActivityLikesById(activityId: string) {
    const response = await this.client.get(
      `api/healthgram/activity-likes/list/${activityId}`
    );
    return response.data;
  }
}
