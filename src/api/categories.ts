export const fetchCategories = async (url: string): Promise<string[]> => {
  try {
    const res = await fetch(url);
    const data = await res.json();
    return data;
  } catch (err) {
    console.log(err);
    throw Error((err as Error).message);
  }
};
