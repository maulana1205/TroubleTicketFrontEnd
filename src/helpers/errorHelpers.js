export function handleError(error) {
  console.error('API Error:', error?.response || error.message);

  if (error.response) {
    const { status, data } = error.response;

    if (status === 422) return data.errors;
    if (status === 401) return data.message || 'Unauthorized';
    if (status === 400) return data.message || 'Bad Request';
    if (status === 500) return data.message || 'Internal Server Error';

    return data.message || 'Unexpected error occurred';
  }

  alert('Something went wrong. Please try again later.');
  return 'Network error. Please check your connection.';
}
