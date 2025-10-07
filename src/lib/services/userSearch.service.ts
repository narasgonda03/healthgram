import { AxiosError, AxiosRequestConfig, AxiosResponse } from 'axios';
import { AxiosConfig } from '../config/axios';

export interface UserSearchResult {
  userId: number;
  firstName: string;
  lastName: string;
  profileImageLink: string | null;
  isFollowing: boolean;
}

export interface UserSearchResponse {
  count: number;
  next: string | null;
  previous: string | null;
  data: UserSearchResult[];
}

export class UserSearchService {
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
    onRequest: UserSearchService.handleRequest,
    onResponse: UserSearchService.handleResponse,
    onError: UserSearchService.handleError,
  }).get();

  static async searchUsers(
    query: string,
    params?: any
  ): Promise<UserSearchResponse> {
    try {
      const response = await this.client.get<UserSearchResponse>(
        '/api/healthgram/search/user',
        { params: { q: query, ...params } }
      );
      return response.data;
    } catch (error) {
      console.error(error);
      throw new Error('Failed to search users');
    }
  }
}
