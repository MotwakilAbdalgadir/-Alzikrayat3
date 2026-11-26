// Small fetch wrapper: JSON handling, x-user-id header, consistent error messages
export async function apiFetch(url, { method = 'GET', body, userId, formData } = {}) {
  const headers = {};
  if (userId) headers['x-user-id'] = userId;

  const options = { method, headers };
  if (formData) {
    options.body = formData; // browser sets multipart boundary itself
  } else if (body) {
    headers['Content-Type'] = 'application/json';
    options.body = JSON.stringify(body);
  }

  const res = await fetch(url, options);
  let data = null;
  try {
    data = await res.json();
  } catch {
    // empty or non-JSON body
  }

  if (!res.ok) {
    const details = data?.errors?.length ? `: ${data.errors.join(', ')}` : '';
    throw new Error((data?.message || `Request failed (${res.status})`) + details);
  }
  return data;
}
