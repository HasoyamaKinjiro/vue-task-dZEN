export const useToken = () => {
  const token = useCookie<string | null>("token");

  const load = async () => {
    if (!token.value) {
      const { data, error } = await useFetch("/api/token");

      if (error.value) throw createError("Cannot load token");
      token.value = data.value?.token || null;
    }
    return token.value!;
  };

  return {
    token,
    load,
  };
};
