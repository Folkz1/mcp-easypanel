export class EasypanelClient {
    endpoint;
    token = '';
    email;
    password;
    isAuthenticated = false;
    constructor(config) {
        this.endpoint = config.endpoint.replace(/\/$/, '');
        this.email = config.email;
        this.password = config.password;
    }
    async authenticate() {
        if (this.isAuthenticated)
            return;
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
        const data = await response.json();
        this.token = data.result.data.json.token;
        this.isAuthenticated = true;
    }
    async request(route, method, body) {
        await this.authenticate();
        const url = `${this.endpoint}${route}`;
        const options = {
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
            return this.handleResponse(response);
        }
        if (method === 'POST' && body) {
            options.body = JSON.stringify(body);
        }
        const response = await fetch(url, options);
        return this.handleResponse(response);
    }
    async handleResponse(response) {
        if (!response.ok) {
            const error = await response.text();
            throw new Error(`Easypanel API Error: ${response.status} - ${error}`);
        }
        const data = await response.json();
        return data.result.data.json;
    }
    async get(route, input) {
        return this.request(route, 'GET', input ? { json: input } : { json: null });
    }
    async post(route, body) {
        return this.request(route, 'POST', { json: body });
    }
}
