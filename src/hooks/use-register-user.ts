/* eslint-disable @typescript-eslint/no-explicit-any */
// ===== IMPORTS & DEPENDENCIES =====
import { useMutation } from "@tanstack/react-query";
import { registerUserApi, RegisterUserDto } from "@/services/auth.service";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

// ===== CUSTOM HOOK =====
export default function useRegisterUser() {
  const router = useRouter();
  return useMutation<any, Error, RegisterUserDto>({
    mutationFn: registerUserApi,
    onSuccess: () => {
      toast.success(
        "ثبت نام با موفقیت انجام شد. لینک فعالسازی به ایمیل ارسال شد"
      );
      router.push("/login");
    },
    onError: (error) => {
      console.error("Register error:", error.message);
      toast.error(error.message);
    },
  });
}
