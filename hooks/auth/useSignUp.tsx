import { useMutation } from "@tanstack/react-query";
import { useRouter } from "expo-router";
import { useDispatch } from "react-redux";
import { setEmail } from "../../store/Slice/authSlice";
import { signUp } from "../../utils/endpoint";
import { APICall } from "../../utils/functions";

export function useSignUp() {
    const dispatch = useDispatch();
    const router = useRouter();

    return useMutation({
        mutationFn: async (data: { username: string; email: string; password_confirmation: string; password: string }) => {
            dispatch(
                setEmail(data?.email)
            );

            const response = await APICall(signUp, [data], true);
            return response?.data;
        },
        onSuccess: (data) => {
            router.push("/otpScreen");
        },
    });
}
