window.SAMAPI = {
  async request(path, options = {}) {
    const [route, query = ""] = path.replace(/^\//, "").split("?", 2);
    const endpoint = new URL("/api/index.php", window.location.origin);
    endpoint.searchParams.set("path", route);
    new URLSearchParams(query).forEach((value, key) => endpoint.searchParams.append(key, value));
    const response = await fetch(endpoint, { credentials: "same-origin", ...options, headers: { "Content-Type": "application/json", ...(options.headers || {}) } });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(result.error || `Permintaan gagal (${response.status})`);
    return result;
  },
  get(path) { return this.request(path); },
  post(path, data) { return this.request(path, { method: "POST", body: JSON.stringify(data) }); },
  put(path, data) { return this.request(path, { method: "PUT", body: JSON.stringify(data) }); },
  patch(path, data) { return this.request(path, { method: "PATCH", body: JSON.stringify(data) }); },
  delete(path) { return this.request(path, { method: "DELETE" }); }
};
