import { AxiosError, AxiosRequestConfig, AxiosResponse } from 'axios';
import { AxiosConfig } from '../config/axios';
import Cookies from 'js-cookie';
import {
  updateUserResponseSchema,
  User,
} from '../validators/userProfile.schema';
import { userSchema } from '../validators/auth';

const mainBaseURL = process.env.NEXT_PUBLIC_MAIN_API_URL;

export class AccountService {
  private static handleRequest(config: AxiosRequestConfig): AxiosRequestConfig {
    console.log(`Making request to ${config.url} with headers`);
    return config;
  }

  private static handleResponse(response: AxiosResponse): void {
    console.log(`Received response from ${response.config.url}`);
    console.log('Response data:', response.data);
  }

  private static handleError(error: AxiosError): void {
    console.log('Error during API call ', error.message);
    if (error.response?.status === 401) {
      Cookies.remove('access_token');
      localStorage.removeItem('user');
      window.location.href =
        process.env.NODE_ENV === 'production'
          ? 'https://healthgram.waitnjoy.com/login'
          : 'http://localhost:3000/login';
      console.log('Unauthorized! Token may need to be refreshed.');
    }
  }

  private static readonly client = new AxiosConfig({
    baseURL: mainBaseURL,
    onRequest: AccountService.handleRequest,
    onResponse: AccountService.handleResponse,
    onError: AccountService.handleError,
  }).get();

  static async getProfile() {}

  static async getUserData() {
    const response = await this.client.get('api/home/user-data');
    return userSchema.parse(response.data.data);
  }

  static async updateProfile(data: User) {
    const response = await this.client.put('/api/customer/update', data);
    return updateUserResponseSchema.parse(response.data);
  }
}
