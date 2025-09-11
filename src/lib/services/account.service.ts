import { AxiosError, AxiosRequestConfig, AxiosResponse } from 'axios';
import { AxiosConfig } from '../config/axios';
import Cookies from 'js-cookie';
import {
  updateUserResponseSchema,
  User,
} from '../validators/userProfile.schema';
import { userSchema } from '../validators/auth';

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
          ? 'https://waitnjoy.com/login'
          : 'http://localhost:3000/login';
      console.log('Unauthorized! Token may need to be refreshed.');
    }
  }

  private static readonly client = new AxiosConfig({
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

  static async getOrders(page: number) {
    const response = await this.client.get(
      'api/account/video-consultation/order/list',
      {
        params: { page },
      }
    );
    return response.data;
  }

  static async getPhysicalOrders(page: number) {
    const response = await this.client.get(
      'api/account/physical-consultation/order/list',
      {
        params: { page },
      }
    );
    return response.data;
  }

  static async getEvents(page: number) {
    const response = await this.client.get('/api/account/events', {
      params: { page },
    });
    return response.data;
  }

  static async getMyEventDetails(eventId: string) {
    const response = await this.client.get(`/api/account/events/${eventId}`);
    return response.data.data;
  }

  static async getOrderDetails(orderId: string) {
    const { data } = await this.client.get(
      `api/account/video-consultation/order/${orderId}`
    );
    return data.data;
  }

  static async getPhysicalOrderDetails(orderId: string) {
    const { data } = await this.client.get(
      `api/account/physical-consultation/order/${orderId}`
    );
    return data.data;
  }

  static async getPrescriptions() {
    const response = await this.client.get(`/api/consultation/prescriptions`);
    return response.data.data;
  }
}
