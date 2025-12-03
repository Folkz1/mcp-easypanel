import type { EasypanelConfig } from './types.js';
export declare class EasypanelClient {
    private endpoint;
    private token;
    private email;
    private password;
    private isAuthenticated;
    constructor(config: EasypanelConfig);
    authenticate(): Promise<void>;
    private request;
    private handleResponse;
    get<T>(route: string, input?: unknown): Promise<T>;
    post<T>(route: string, body: unknown): Promise<T>;
}
