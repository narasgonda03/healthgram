import { userSchema } from '@/lib/validators/auth';
import type { Axios } from 'axios';

export class UserApi {
  private readonly axios: Axios;

  constructor(axios: Axios) {
    this.axios = axios;
  }

  async getUserProfile() {
    const response = await this.axios.get('/api/home/user-data');
    console.log(response.data.data);

    return userSchema.parse(response.data.data);
  }
}

export default UserApi;
