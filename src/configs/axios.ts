import type { AxiosError, AxiosInstance, AxiosResponse } from "axios";
import axios from "axios";

import { API_BASE_URL } from "@/configs/base-url";
import { getToken } from "@/utils/token";
import { handle401Error } from "@/utils/general";

const axiosInstance: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: { "Content-Type": "application/json" },
});

axiosInstance.interceptors.request.use(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (config: any) => {
    const TOKEN = getToken();

    if (TOKEN) {
      config.headers!.Authorization = `Bearer ${TOKEN}`;
    }

    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  }
);

axiosInstance.interceptors.response.use(
  (response: AxiosResponse) => {
    return response;
  },
  (error: AxiosError) => {
    if (error?.response?.status === 401) {
      handle401Error();
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
