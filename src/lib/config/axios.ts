import axios, {
  AxiosRequestConfig,
  type Axios,
  type AxiosError,
  type AxiosResponse,
  type CreateAxiosDefaults,
} from 'axios';
import { env } from './env';
import Cookies from 'js-cookie';
import { getToken } from '../utils';
import { _Function } from '../validators/base.schema';

type Headers = CreateAxiosDefaults['headers'];
const baseHeaders: Headers = {
  'Content-Type': 'application/json',
  Accept: 'application/json',
};

interface AxiosConfigProps {
  baseURL?: string;
  headers?: Headers;
  prefix?: `/${string}`;
  allowMultipleInterceptors?: boolean;
  onRequest?: _Function<AxiosRequestConfig, AxiosRequestConfig>;
  onResponse?: _Function<AxiosResponse>;
  onError?: _Function<AxiosError>;
}

export class AxiosConfig {
  private readonly axiosInstance: Axios;
  private requestInterceptor: number | null = null;
  private responseInterceptor: number | null = null;
  private readonly allowMultipleInterceptors: boolean = false;

  private createInstance({
    baseURL,
    headers = {},
    prefix = '/',
  }: Pick<AxiosConfigProps, 'baseURL' | 'headers' | 'prefix'>) {
    return axios.create({
      baseURL: (baseURL ?? env.NEXT_PUBLIC_API_URL) + (prefix ?? ''),
      headers: {
        ...baseHeaders,
        ...headers,
      },
      withCredentials: true, // ✅ allow cookies/session sharing
      timeout: 20000,
    });
  }

  private useRequestInterceptor({
    onRequest,
  }: Pick<AxiosConfigProps, 'onRequest'>) {
    if (!this.allowMultipleInterceptors && this.requestInterceptor !== null) {
      this.axiosInstance.interceptors.request.eject(this.requestInterceptor);
    }

    this.requestInterceptor = this.axiosInstance.interceptors.request.use(
      (config) => {
        const token = getToken();
        if (token) {
          // ✅ Use Bearer format
          config.headers.Authorization = `Bearer ${token}`;
        }
        if (onRequest) onRequest(config);
        return config;
      }
    );
  }

  private useResponseInterceptor({
    onResponse,
    onError,
  }: Pick<AxiosConfigProps, 'onResponse' | 'onError'>) {
    if (!this.allowMultipleInterceptors && this.responseInterceptor !== null)
      this.axiosInstance.interceptors.response.eject(this.responseInterceptor);

    this.responseInterceptor = this.axiosInstance.interceptors.response.use(
      (response) => {
        if (onResponse) onResponse(response);
        return response;
      },
      (error: AxiosError) => {
        // ✅ Fix: use error.response?.status
        if (error.response?.status === 401) {
          const domain =
            env.NEXT_PUBLIC_NODE_ENV === 'production' ? 'waitnjoy.com' : '';

          Cookies.remove('access_token', { path: '/', domain });
          Cookies.remove('refresh_token', { path: '/', domain });

          localStorage.removeItem('user');
          window.location.href = '/login';
        }

        if (onError) onError(error);
        return Promise.reject(error);
      }
    );
  }

  constructor({
    baseURL,
    allowMultipleInterceptors = false,
    headers,
    prefix,
    onRequest,
    onResponse,
    onError,
  }: AxiosConfigProps = {}) {
    this.allowMultipleInterceptors = allowMultipleInterceptors;
    this.axiosInstance = this.createInstance({ baseURL, headers, prefix });
    if (onRequest) {
      this.useRequestInterceptor({ onRequest });
    }
    if (onResponse || onError)
      this.useResponseInterceptor({ onResponse, onError });
  }

  get() {
    return this.axiosInstance;
  }

  clearAllInterceptors() {
    this.axiosInstance.interceptors.request.clear();
    this.requestInterceptor = null;

    this.axiosInstance.interceptors.response.clear();
    this.responseInterceptor = null;
  }
}

export class AxiosConfigApi {
  private readonly axiosInstance: Axios;
  private requestInterceptor: number | null = null;
  private responseInterceptor: number | null = null;
  private readonly allowMultipleInterceptors: boolean = false;

  private createInstance({
    headers = {},
    prefix = '/',
  }: Pick<AxiosConfigProps, 'headers' | 'prefix'>) {
    return axios.create({
      baseURL: env.NEXT_PUBLIC_API_URL + (prefix ?? ''),
      headers: {
        ...baseHeaders,
        ...headers,
      },
      withCredentials: true, // ✅ allow cookies/session sharing
      timeout: 20000,
    });
  }

  private useRequestInterceptor({
    onRequest,
  }: Pick<AxiosConfigProps, 'onRequest'>) {
    if (!this.allowMultipleInterceptors && this.requestInterceptor !== null) {
      this.axiosInstance.interceptors.request.eject(this.requestInterceptor);
    }

    this.requestInterceptor = this.axiosInstance.interceptors.request.use(
      (config) => {
        const token = getToken();
        if (token) {
          // ✅ Use Bearer format
          config.headers.Authorization = `Bearer ${token}`;
        }
        if (onRequest) onRequest(config);
        return config;
      }
    );
  }

  private useResponseInterceptor({
    onResponse,
    onError,
  }: Pick<AxiosConfigProps, 'onResponse' | 'onError'>) {
    if (!this.allowMultipleInterceptors && this.responseInterceptor !== null)
      this.axiosInstance.interceptors.response.eject(this.responseInterceptor);

    this.responseInterceptor = this.axiosInstance.interceptors.response.use(
      (response) => {
        if (onResponse) onResponse(response);
        return response;
      },
      (error: AxiosError) => {
        // ✅ Fix: use error.response?.status
        if (error.response?.status === 401) {
          const domain =
            env.NEXT_PUBLIC_NODE_ENV === 'production' ? 'waitnjoy.com' : '';

          Cookies.remove('access_token', { path: '/', domain });
          Cookies.remove('refresh_token', { path: '/', domain });

          localStorage.removeItem('user');
          window.location.href = '/login';
        }

        if (onError) onError(error);
        return Promise.reject(error);
      }
    );
  }

  constructor({
    allowMultipleInterceptors = false,
    headers,
    prefix,
    onRequest,
    onResponse,
    onError,
  }: AxiosConfigProps = {}) {
    this.allowMultipleInterceptors = allowMultipleInterceptors;
    this.axiosInstance = this.createInstance({ headers, prefix });
    if (onRequest) {
      this.useRequestInterceptor({ onRequest });
    }
    if (onResponse || onError)
      this.useResponseInterceptor({ onResponse, onError });
  }

  get() {
    return this.axiosInstance;
  }

  clearAllInterceptors() {
    this.axiosInstance.interceptors.request.clear();
    this.requestInterceptor = null;

    this.axiosInstance.interceptors.response.clear();
    this.responseInterceptor = null;
  }
}
