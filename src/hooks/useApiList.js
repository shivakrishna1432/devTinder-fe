import { useCallback, useEffect, useState } from "react";
import api from "@/lib/api";
import { getApiErrorMessage } from "@/lib/apiError";

const useApiList = (endpoint, onData, fallbackMessage, enabled = true) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    if (!enabled) return undefined;

    const controller = new AbortController();
    const load = async () => {
      try {
        const response = await api.get(endpoint, {
          signal: controller.signal,
        });
        const data = response?.data?.data;
        if (!Array.isArray(data)) {
          throw new Error("The server returned an unexpected response.");
        }
        onData(data);
      } catch (requestError) {
        if (!controller.signal.aborted) {
          setError(getApiErrorMessage(requestError, fallbackMessage));
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    load();
    return () => controller.abort();
  }, [enabled, endpoint, fallbackMessage, onData, reloadKey]);

  const retry = useCallback(() => {
    setLoading(true);
    setError(null);
    setReloadKey((key) => key + 1);
  }, []);

  return { loading, error, retry };
};

export default useApiList;
