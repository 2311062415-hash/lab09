import axios from "axios";

const axiosClient = axios.create({
  baseURL:
    import.meta.env.VITE_API_BASE_URL ??
    "http://localhost:8080",

  headers: {
    "Content-Type": "application/json",
  },
});

axiosClient.interceptors.request.use(
  (config) => {
    const session = localStorage.getItem("crs_auth_session");

    if (!session) {
      return config;
    }

    /*
     * crs_auth_session có thể là:
     *
     * {
     *   token: "...",
     *   username: "student1",
     *   role: "STUDENT"
     * }
     *
     * hoặc có thể chỉ là token.
     */

    let token = session;

    try {
      const parsed = JSON.parse(session);

      if (parsed?.token) {
        token = parsed.token;
      }
    } catch {
      // session vốn đã là token string
    }

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },

  (error) => {
    return Promise.reject(error);
  }
);

axiosClient.interceptors.response.use(
  (response) => {
    return response;
  },

  (error) => {
    /*
     * CHỈ logout khi JWT thực sự hết hạn / không hợp lệ.
     *
     * 403 không được xóa token.
     * 400 cũng không được xóa token.
     */

    if (error.response?.status === 401) {
      localStorage.removeItem("crs_token");
      localStorage.removeItem("crs_auth_session");

      window.dispatchEvent(
        new Event("crs:session-expired")
      );

      if (window.location.pathname !== "/login") {
        window.location.replace("/login");
      }
    }

    return Promise.reject(error);
  }
);

export default axiosClient;