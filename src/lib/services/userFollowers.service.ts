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

export class UserFollowersService {
  private static handleRequest(config: AxiosRequestConfig): AxiosRequestConfig {
    console.log(`Making request to ${config.url}`, config.params);
    return config;
  }

  private static handleResponse(response: AxiosResponse): void {
    console.log(`Received response from ${response.config.url}`, response.data);
  }

  private static handleError(error: AxiosError): void {
    console.log('Error in Followers API:', error.message);
  }

  private static readonly client = new AxiosConfig({
    onRequest: UserFollowersService.handleRequest,
    onResponse: UserFollowersService.handleResponse,
    onError: UserFollowersService.handleError,
  }).get();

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
