/* eslint-disable @typescript-eslint/no-explicit-any */

import { useMutation } from "@tanstack/react-query";

import { setToken } from "@/utils/token";
import { loginUserApi } from "@/services/auth.service";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { useUser } from "@/context/user-context";

interface LoginUserDto {
  email: string;
  password: string;
}

export default function useLoginUser() {
  const router = useRouter();
  const { user, setUserContext } = useUser();
  return useMutation<any, Error, LoginUserDto>({
    mutationFn: loginUserApi,
    onSuccess: (res) => {
      toast.success("به سایت پیش بینی خوش آمدی");
      router.push("/");
      if (res.session.access_token) {
        setToken(res.session.access_token);
        setUserContext({
          email: res?.session?.user?.user_metadata.email,
          email_verified: res?.session?.user?.user_metadata.email_verified,
          name: res?.session?.user?.user_metadata.name,
          role: res?.session?.user?.user_metadata.role,
        });
      }
    },
    onError: (err) => {
      console.error("Login failed:", err.message);
      toast.error(err.message);
    },
  });
}
