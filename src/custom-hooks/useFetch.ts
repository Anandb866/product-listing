import { useEffect, useState } from "react";

export const useFetch = <T>(
  fetcher: (url: string) => Promise<T>,
  url: string,
) => {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<Error | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    (async function fetchData() {
      try {
        setIsLoading(true);
        const temp = await fetcher(url);
        setData(temp);
        setIsLoading(false);
      } catch (err) {
        setError(err as Error);
        setIsLoading(false);
        console.error("Error while fetching data ---> ", err);
      }
    })();
  }, [fetcher, url]);

  return { data, isLoading, error };
};
