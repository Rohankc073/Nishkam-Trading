const request = async (url, options = {}) => {
  const res = await fetch(url, {
    credentials: "include", // sends the session cookie
    headers:
      options.body instanceof FormData
        ? {}
        : { "Content-Type": "application/json" },
    ...options,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Request failed");
  return data;
};

export const api = {
  get: (url) => request(url),
  post: (url, body) =>
    request(url, {
      method: "POST",
      body: body instanceof FormData ? body : JSON.stringify(body),
    }),
  put: (url, body) =>
    request(url, { method: "PUT", body: JSON.stringify(body) }),
  del: (url) => request(url, { method: "DELETE" }),
};
