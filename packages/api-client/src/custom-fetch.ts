type ClientConfig = {
  baseUrl: string;
  credentials?: RequestCredentials;
};

let config: ClientConfig = {
  baseUrl: '',
  credentials: 'include',
};

export function configureClient(next: ClientConfig): void {
  config = { ...config, ...next };
}

export async function customFetch<T>(
  url: string,
  options: RequestInit,
): Promise<T> {
  const response = await fetch(`${config.baseUrl}${url}`, {
    ...options,
    credentials: config.credentials,
  });

  if (!response.ok) {
    throw {
      statusCode: response.status,
      message: await readErrorMessage(response),
    };
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return (await response.json()) as T;
}

async function readErrorMessage(
  response: Response,
): Promise<string | undefined> {
  try {
    const body: unknown = await response.json();

    if (typeof body !== 'object' || body === null || !('message' in body)) {
      return undefined;
    }

    const { message } = body;

    return typeof message === 'string' && message.trim() !== ''
      ? message
      : undefined;
  } catch {
    return undefined;
  }
}
