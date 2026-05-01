import type { ApiClient } from './client';

export class ItemsApi {
  private apiClient: ApiClient;
  constructor(apiClient: ApiClient) {
    this.apiClient = apiClient;
  }
  async getItems() {
    const resulte = await this.apiClient.get();
    console.log(resulte);
  }
}
