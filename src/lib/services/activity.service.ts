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

  static async getActivities() {
    try {
      const response = await this.client.get('/api/healthgram/activity/list');
      return response.data;
    } catch (error) {
      console.log(error);
      throw new Error('Failed to get activities');
    }
  }
  static async getActivityDetails(id: string | number) {
    try {
      const response = await this.client.get(
        'api/healthgram/activity/details',
        {
          params: { id },
        }
      );
      return response.data;
    } catch (error) {
      console.log(error);
      throw new Error('Failed to get activity details');
    }
  }
  static async deleteActivity(id: string | number) {
    try {
      const response = await this.client.delete(
        `api/healthgram/activity/delete/${id}`
      );
      return response.data;
    } catch (error) {
      console.log(error);
      throw new Error('Failed to delete activity');
    }
  }
  static async updateActivityDetails(id: string | number, data: any) {
    try {
      const response = await this.client.put(
        `api/healthgram/activity/details/${id}`,
        data
      );
      return response.data;
    } catch (error) {
      console.log(error);
      throw new Error('Failed to update activity details');
    }
  }
  static async getActivityCategories() {
    try {
      const response = await this.client.get(
        'api/healthgram/activity-categories/list'
      );
      return response.data;
    } catch (error) {
      console.log(error);
      throw new Error('Failed to get activity categories');
    }
  }
  static async getCountries() {
    try {
      const response = await this.client.get('api/healthgram/countries/list');
      return response.data;
    } catch (error) {
      console.log(error);
      throw new Error('Failed to get countries list');
    }
  }
  static async getActivityLikes(params?: any) {
    try {
      const response = await this.client.get(
        'api/healthgram/activity-likes/list',
        { params }
      );
      return response.data;
    } catch (error) {
      console.log(error);
      throw new Error('Failed to get activity likes');
    }
  }
  static async deleteActivityLike(id: string | number) {
    try {
      const response = await this.client.delete(
        `api/healthgram/activity-likes/delete/${id}`
      );
      return response.data;
    } catch (error) {
      console.log(error);
      throw new Error('Failed to delete activity like');
    }
  }
  static async addActivityLike(data: any) {
    try {
      const response = await this.client.post(
        'api/healthgram/activity-likes/add',
        data
      );
      return response.data;
    } catch (error) {
      console.log(error);
      throw new Error('Failed to add activity like');
    }
  }
  static async getfetchActivityFeed() {
    try {
      const response = await this.client.get('api/healthgram/activity/feed');
      return response.data;
    } catch (error) {
      console.log(error);
      throw new Error('Failed to get activity feed');
    }
  }
}
