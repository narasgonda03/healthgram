import { AxiosError, AxiosResponse } from 'axios';
import { AxiosConfig } from '../config/axios';
import { LoginInput, RegisterInput } from '@/lib/validators/auth';

const mainBaseURL = process.env.NEXT_PUBLIC_MAIN_API_URL;

export class AuthService {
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
    baseURL: mainBaseURL, // ✅ same as EditProfileService
    onResponse: AuthService.handleResponse,
    onError: AuthService.handleError,
  }).get();

  static async login(data: LoginInput) {
    const response = await this.client.post('/api/login', data); // ✅ update endpoint if needed
    return response.data;
  }

  static async register(data: RegisterInput) {
    const response = await this.client.post('/api/register', data);
    return response.data?.data ?? response.data;
  }

  static async forgotPassword(email: string) {
    const response = await this.client.post('/api/forgot-password', { email });
    return response.data?.data ?? response.data;
  }

  static async verifyOtp(data: any) {
    const response = await this.client.post('api/verify-otp', data);
    return response.data.data;
  }

  static async resetPassword(data: any) {
    const response = await this.client.post('api/reset-password', data);
    return response.data.data;
  }

  static async activateAccount(data: { token: string; id: string }) {
    const response = await this.client.get(`api/activate`, {
      params: {
        uid: data.id,
        token: data.token,
      },
    });

    return response.status;
  }
}
