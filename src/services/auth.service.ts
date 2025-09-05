/* eslint-disable @typescript-eslint/no-explicit-any */
// ===== IMPORTS & DEPENDENCIES =====

import axiosInstance from "@/configs/axios";

// ===== TYPES & INTERFACES =====
export interface RegisterUserDto {
  email: string;
  password: string;
  name: string;
}

export interface LoginUserDto {
  email: string;
  password: string;
}

export const registerUserApi = async (data: RegisterUserDto): Promise<any> => {
  const response = await axiosInstance.post(
    "/functions/v1/register-user",
    data
  );
  return response.data;
};

export const loginUserApi = async (data: LoginUserDto): Promise<any> => {
  const res = await axiosInstance.post("/functions/v1/login-user", data);
  return res.data;
};
