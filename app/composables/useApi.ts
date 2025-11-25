export const useApi = <T>(url: string, token: string, options: any = {}) => {
  return useFetch<T>(url, {
    ...options,
    headers: {
      ...(options.headers || {}),
      Authorization: `Bearer ${token}`,
    },
    onResponseError({ response }) {
      console.error("API error:", response.status, response._data);
    },
    lazy: true,
  });
};
