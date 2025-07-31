import { AxiosError, AxiosRequestConfig, AxiosResponse } from 'axios';
import { AxiosConfig } from '../config/axios';

export class FollowerService {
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
    onRequest: FollowerService.handleRequest,
    onResponse: FollowerService.handleResponse,
    onError: FollowerService.handleError,
  }).get();

  static async getFollowers() {
    try {
      const response = await this.client.get('api/healthgram/followers/list');
      return response.data;
    } catch (error) {
      console.error(error);
      throw new Error('Failed to get followers');
    }
  }

  static async addFollower(payload: any) {
    try {
      const response = await this.client.post(
        '/api/healthgram/followers/add',
        payload
      );
      return response.data;
    } catch (error) {
      console.log(error);
      throw new Error('Failed to add follower');
    }
  }

  static async deleteFollower(followerId: number) {
    try {
      const response = await this.client.delete(
        `/api/healthgram/followers/delete/${followerId}`
      );
      return response.data;
    } catch (error) {
      console.log(error);
      throw new Error(`Failed to delete follower with ID: ${followerId}`);
    }
  }
}
