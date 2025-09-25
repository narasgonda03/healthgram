import { AxiosError, AxiosRequestConfig, AxiosResponse } from 'axios';
import { AxiosConfig } from '../config/axios';

export class CommentService {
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
    onRequest: CommentService.handleRequest,
    onResponse: CommentService.handleResponse,
    onError: CommentService.handleError,
  }).get();

  static async getComments(params?: any) {
    try {
      if (params?.activityId) {
        const response = await this.client.get(
          `api/healthgram/comments/${params.activityId}`,
          { params: { page: params.page } }
        );
        return {
          ...response.data,
          page: params.page || 1,
        };
      }

      const response = await this.client.get('api/healthgram/comments/', {
        params: { ...params, page: params.page },
      });

      return {
        ...response.data,
        page: params.page || 1,
      };
    } catch (error) {
      console.error('GetComments error:', error);
      throw new Error('Failed to get comments');
    }
  }

  static async getComment(id: number) {
    try {
      const response = await this.client.get(`api/healthgram/comments/${id}`);
      return response.data;
    } catch (error) {
      console.error('GetComment error:', error);
      throw new Error('Failed to get comment');
    }
  }

  static async addComment(data: any) {
    try {
      const response = await this.client.post(
        'api/healthgram/comments/add',
        data
      );
      return response.data;
    } catch (error) {
      console.log(error);
      throw new Error('Failed to add comment');
    }
  }

  static async updateComment(id: number, data: any) {
    try {
      const response = await this.client.patch(
        `api/healthgram/comments/update/${id}`,
        data
      );
      return response.data;
    } catch (error) {
      console.log(error);
      throw new Error('Failed to update comment');
    }
  }

  static async deleteComment(id: number) {
    try {
      const response = await this.client.delete(
        `api/healthgram/comments/delete/${id}`
      );
      return response.data;
    } catch (error) {
      console.log(error);
      throw new Error('Failed to delete comment');
    }
  }
}
