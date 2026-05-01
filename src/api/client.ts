type ApiClientOptions = {
  header?: Record<string, string>;
  method?: string;
  body?: unknown;
};
export class ApiClient {
  private baseUrl: string;
  data = {};
  constructor() {
    this.baseUrl =
      import.meta.env.VITE_DATABASE_URL || import.meta.env.VITE_API_URL || '';
  }
  parseResponse = async (response: Response) => {
    console.log(this.baseUrl);
    const contentType = response.headers.get('Content-Type');
    if (contentType && contentType.includes('application/json')) {
      const dataJson = await response.json();
      this.data = dataJson;
    }

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }
    return this.data;
  };
  request = async (endpoint?: string, options?: ApiClientOptions) => {
    const isGet = options?.method?.toUpperCase() === 'GET';
    const { body, header, method } = options || {};
    const response = await fetch(`${this.baseUrl}${endpoint || ''}`, {
      method: method || 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...(header || {}),
      },
      body: isGet ? undefined : body ? JSON.stringify(body) : undefined,
    });
    return await this.parseResponse(response);
  };

  get = async (endpoint?: string) => {
    return await this.request(endpoint);
  };
}
