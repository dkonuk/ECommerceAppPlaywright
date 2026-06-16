import {type APIRequestContext, type APIResponse} from "@playwright/test";

export type QueryParams = Record<string, string | number | boolean | undefined>;

export abstract class BaseAPIClient {
    protected readonly request: APIRequestContext;

    constructor(request: APIRequestContext) {
        this.request = request;
    }

    protected async _get(path: string, params?: QueryParams): Promise<APIResponse> {
        return this.request.get(path, { params: stripUndefined(params) });
    }

    protected async _post(path: string, data?: unknown): Promise<APIResponse> {
        return this.request.post(path, data !== undefined ? { data } : undefined);
    }

    protected async _put(path: string, data?: unknown): Promise<APIResponse> {
        return this.request.put(path, data !== undefined ? { data } : undefined);
    }

    protected async _delete(path: string): Promise<APIResponse> {
        return this.request.delete(path);
    }

}
function stripUndefined(
    params?: QueryParams,
): Record<string, string | number | boolean> | undefined {
    if (!params) return undefined;
    const cleaned: Record<string, string | number | boolean> = {};
    for (const [key, value] of Object.entries(params)) {
        if (value !== undefined) cleaned[key] = value;
    }
    return Object.keys(cleaned).length > 0 ? cleaned : undefined;
}

export async function expectOk<T>(response: APIResponse): Promise<T> {
    if (!response.ok()) {
        const body = await response.text();
        throw new Error(
            `Request to ${response.url()} failed [${response.status()}]: ${body}`,
        );
    }
    return (await response.json()) as T;
}