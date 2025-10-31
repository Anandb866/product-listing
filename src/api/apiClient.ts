interface RequestOptions {
  method?: "GET" | "POST" | "PUT" | "DELETE" | "PATCH";
  headers?: Record<string, string>;
  body?: unknown | null;
}

export const apiClient = async <T>(
  url: string,
  options: RequestOptions = { method: "GET" },
): Promise<T | undefined | number> => {
  try {
    const response = await fetch(url, {
      method: options.method,
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
      body: options.body ? JSON.stringify(options.body) : null,
    });

    if (!response.ok) {
      return response.status;
    }

    const resData: T = await response.json();
    return resData;
  } catch (err) {
    console.log(err);
  }
};
