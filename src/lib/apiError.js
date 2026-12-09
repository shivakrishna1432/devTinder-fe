export const getApiErrorMessage = (error, fallbackMessage) => {
  const message = error?.response?.data?.message;
  if (typeof message === "string" && message.trim()) return message;
  if (!error?.response && typeof error?.message === "string" && error.message) {
    return error.message;
  }
  return fallbackMessage;
};
