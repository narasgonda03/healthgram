import { AxiosError, AxiosRequestConfig, AxiosResponse } from 'axios';
import { AxiosConfig } from '../config/axios';

export class LikesCommentsService {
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
    onRequest: LikesCommentsService.handleRequest,
    onResponse: LikesCommentsService.handleResponse,
    onError: LikesCommentsService.handleError,
  }).get();

  static async getLikesComments(page: number = 1) {
    try {
      const response = await this.client.get('/api/healthgram/comments/list', {
        params: { page },
      });
      return response.data;
    } catch (error) {
      console.error(error);
      throw new Error('Failed to get comment likes');
    }
  }

  static async addLikeComment(payload: any) {
    try {
      const response = await this.client.post(
        'api/healthgram/comment-likes/add',
        payload
      );
      return response.data;
    } catch (error) {
      console.error(error);
      throw new Error('Failed to add comment like');
    }
  }

  static async deleteLikeComment(likeCommentId: number) {
    try {
      const response = await this.client.delete(
        `api/healthgram/comment-likes/delete/${likeCommentId}`
      );
      return response.data;
    } catch (error) {
      console.error(error);
      throw new Error(
        `Failed to delete comment like with ID: ${likeCommentId}`
      );
    }
  }
}
