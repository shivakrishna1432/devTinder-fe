export const getApiErrorMessage = (error, fallbackMessage) => {
  const message = error?.response?.data?.message;
  return typeof message === "string" && message.trim()
    ? message
    : fallbackMessage;
};
