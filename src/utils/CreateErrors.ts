export const createError = (message: string, status: number) => {
  const error = new Error(message) as any;
  error.statusCode = status;
  return error;
};
