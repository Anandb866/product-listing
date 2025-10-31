import { getValue } from "../utils/utils.ts";

export const postRequest = async <T>(
  body: T,
  url: string,
  headers: HeadersInit,
) => {
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: headers,
      body: JSON.stringify(body),
    });
    return await response.json();
  } catch (err) {
    throw new Error((err as Error).message);
  }
};

export const getRequest = async (
  url: string,
  headers: HeadersInit,
  key?: string,
) => {
  try {
    const response = await fetch(url, {
      method: "GET",
      headers: headers,
    });
    const responseData = await response.json();
    const ans = key ? getValue(key, responseData) : response;
    return ans;
  } catch (err) {
    throw new Error((err as Error).message);
  }
};
