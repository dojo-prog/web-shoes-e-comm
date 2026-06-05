const getErrorMessage = (error: any): string => {
  return (
    error?.response?.data?.message || "Something went wrong. Please try again."
  );
};

export default getErrorMessage;
