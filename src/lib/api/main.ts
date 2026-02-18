import axios, { Axios, AxiosError } from 'axios';
import { ReadonlyRequestCookies } from 'next/dist/server/web/spec-extension/adapters/request-cookies';
import Cookies from 'js-cookie';
import { permanentRedirect } from 'next/navigation';
import UserApi from './user.api';
import { env } from '../config/env';

const CORS_BLOCKED_METHODS = ['delete', 'put', 'patch'];

class ApiSdk {
  private accessToken: string | null = null;
  private readonly userInstance: Axios;
  user: UserApi;

  constructor() {
    // Payment API instance with a custom base URL
    this.userInstance = this.createAxios(env.NEXT_PUBLIC_MAIN_API_URL);
    this.user = new UserApi(this.userInstance);
  }

  // Helper function to create an Axios instance with custom configurations
  private createAxios(baseURL: string): Axios {
    const ax = axios.create({
      baseURL,
      withCredentials: true,
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
    });

    ax.interceptors.request.use(async (config) => {
      const token = Cookies.get('access_token');

      if (token) {
        config.headers['Authorization'] = `Bearer ${token}`;
      }

      if (CORS_BLOCKED_METHODS.includes(config.method!.toLowerCase())) {
        config.withCredentials = false;
      }

      return config;
    });

    ax.interceptors.response.use(
      (res) => res,
      (err: AxiosError) => {
        if (err.status === 401 || err.status === 403) {
          if (typeof window !== 'undefined')
            window.location.href =
              process.env.NODE_ENV === 'production'
                ? 'https://waitnjoy.com/login'
                : // : 'http://localhost:3000/login'
                  'https://10.173.13.155:3000/login';
          else
            return permanentRedirect(
              process.env.NODE_ENV === 'production'
                ? 'https://waitnjoy.com/login'
                : // : 'http://localhost:3000/login'
                  'https://10.173.13.155:3000/login'
            );
        }
        return Promise.reject(err.message);
      }
    );
    return ax;
  }

  // Attach token to API instances
  attachToken(cookies: ReadonlyRequestCookies) {
    if (this.accessToken) return this;
    const accessToken = cookies.get('access_token')?.value ?? '';
    if (accessToken) {
      this.accessToken = accessToken;
      Object.values(this.getInstances()).forEach((instance) => {
        instance.interceptors.request.use((config) => {
          config.headers.Authorization = `Bearer ${accessToken}`;
          return config;
        });
      });
    }
    return this;
  }

  // Get instances of the APIs (Main and Payment)
  getInstances() {
    return { user: this.userInstance };
  }
}

// Instantiate and export the API SDK
const api = new ApiSdk();
export default api;
