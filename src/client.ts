import type { EasypanelConfig, TrpcResponse } from './types.js';

export class EasypanelClient {
  private endpoint: string;
  private token: string = '';
  private email: string;
  private password: string;
  private isAuthenticated: boolean = false;

  constructor(config: EasypanelConfig) {
    this.endpoint = config.endpoint.replace(/\/$/, '');
    this.email = config.email;
    this.password = config.password;
  }

  async authenticate(): Promise<void> {
    if (this.isAuthenticated) return;

    const response = await fetch(`${this.endpoint}/api/trpc/auth.login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        json: {
          email: this.email,
          password: this.password,
        },
      }),
    });

    if (!response.ok) {
      throw new Error(`Authentication failed: ${response.status}`);
    }

    const data = await response.json() as TrpcResponse<{ token: string }>;
    this.token = data.result.data.json.token;
    this.isAuthenticated = true;
  }

  private async request<T>(
    route: string,
    method: 'GET' | 'POST',
    body?: unknown
  ): Promise<T> {
    await this.authenticate();
    const url = `${this.endpoint}${route}`;
    
    const options: RequestInit = {
      method,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': this.token,
      },
    };

    if (method === 'GET' && body) {
      const params = new URLSearchParams({
        input: JSON.stringify(body),
      });
      const response = await fetch(`${url}?${params}`, options);
      return this.handleResponse<T>(response);
    }

    if (method === 'POST' && body) {
      options.body = JSON.stringify(body);
    }

    const response = await fetch(url, options);
    return this.handleResponse<T>(response);
  }

  private async handleResponse<T>(response: Response): Promise<T> {
    if (!response.ok) {
      const error = await response.text();
      throw new Error(`Easypanel API Error: ${response.status} - ${error}`);
    }
    const data = await response.json() as TrpcResponse<T>;
    return data.result.data.json;
  }

  async get<T>(route: string, input?: unknown): Promise<T> {
    return this.request<T>(route, 'GET', input ? { json: input } : { json: null });
  }

  async post<T>(route: string, body: unknown): Promise<T> {
    return this.request<T>(route, 'POST', { json: body });
  }
}
