
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "expo-router";
import { useDispatch } from "react-redux";
import { setEmail } from "../../store/Slice/authSlice";
import { verifyOtp } from "../../utils/endpoint";
import { APICall } from "../../utils/functions";

export function useOptCode() {
    const dispatch = useDispatch();
    const router = useRouter();

    return useMutation({
        mutationFn: async (data: { email: string; otp: string; }) => {
            dispatch(
                setEmail(data?.email)
            );
            const response = await APICall(verifyOtp, data, true);
            return response?.data;
        },
        onSuccess: (data) => {
            router.push("/signIn");
        },
    });
}
