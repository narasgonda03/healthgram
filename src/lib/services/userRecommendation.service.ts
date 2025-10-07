import { AxiosError, AxiosRequestConfig, AxiosResponse } from 'axios';
import { AxiosConfig } from '../config/axios';

export interface UserRecommendation {
  username: number;
  userId: number;
  firstName: string;
  lastName: string;
  profileImageLink: string | null;
  isFollowing: boolean;
  mutualFriendsCount: number;
}

export interface UserRecommendationsResponse {
  count: number;
  next: string | null;
  previous: string | null;
  data: UserRecommendation[];
}

export class UserRecommendationService {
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
    onRequest: UserRecommendationService.handleRequest,
    onResponse: UserRecommendationService.handleResponse,
    onError: UserRecommendationService.handleError,
  }).get();

  static async getUserRecommendations(
    params?: any
  ): Promise<UserRecommendationsResponse> {
    try {
      const response = await this.client.get<UserRecommendationsResponse>(
        '/api/healthgram/users/recommendations',
        { params }
      );
      return response.data;
    } catch (error) {
      console.error(error);
      throw new Error('Failed to get user recommendations');
    }
  }
}
