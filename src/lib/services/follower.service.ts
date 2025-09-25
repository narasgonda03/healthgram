import { AxiosError, AxiosRequestConfig, AxiosResponse } from 'axios';
import { AxiosConfig } from '../config/axios';

export interface Follower {
  id: number;
  userId: number;
  friendId: number;
  friendFirstName: string;
  friendLastName: string;
  friendImageLink: string | null;
}

export interface FollowersResponse {
  count: number;
  next: string | null;
  previous: string | null;
  data: Follower[];
}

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

  static async getFollowing(page: number = 1) {
    const response = await this.client.get<FollowersResponse>(
      '/api/healthgram/following/list',
      { params: { page } }
    );

    return {
      data: response.data.data || [],
      next: response.data.next || null,
    };
  }

  static async addFollower(payload: { friendId: number }) {
    const response = await this.client.post(
      '/api/healthgram/follow/add',
      payload
    );
    return response.data;
  }

  static async deleteFollower(friendId: number) {
    const response = await this.client.delete(
      `/api/healthgram/follow/delete/${friendId}`
    );
    return response.data;
  }

  static async getFollowers(page: number = 1) {
    const response = await this.client.get<FollowersResponse>(
      `/api/healthgram/followers/list`,
      { params: { page } }
    );

    return {
      data: response.data.data || [],
      next: response.data.next || null,
    };
  }
}
