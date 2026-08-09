class ApiClient {
  constructor() {
    this.baseUrl = "http://localhost:4000/api";

    this.defaultHeaders = {
      "Content-Type": "application/json",
      Accept: "application/json",
    };
  }

 async customFetch(endpoint, options = {}) {
  const url = `${this.baseUrl}${endpoint}`;

  const headers = {
    ...this.defaultHeaders,
    ...options.headers,
  };

  const config = {
    ...options,
    headers,
    credentials: "include", // 👈 Important
  };

  const response = await fetch(url, config);

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Something went wrong");
  }

  return data;
}

  
}

const apiClient = new ApiClient();

export default apiClient;