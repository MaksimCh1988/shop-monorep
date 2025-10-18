const getApiBaseUrl = (): string => {
  if (import.meta.env.DEV) {
    return 'http://localhost:3001/api/v1';
  }

  return import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001/api/v1';
};

export const API_CONFIG = {
  baseUrl: getApiBaseUrl(),
  endpoints: {
    products: '/products',
    categories: '/categories',
  },
  defaultImage: 'https://placehold.co/400x300/cccccc/969696.png?font=lato',
} as const;

export const REQUEST_TIMEOUT = 10000;

export const checkApiHealth = async (): Promise<boolean> => {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);

    const response = await fetch(`${API_CONFIG.baseUrl}/health`, {
      method: 'GET',
      signal: controller.signal,
    });

    clearTimeout(timeoutId);
    return response.ok;
  } catch {
    return false;
  }
};
