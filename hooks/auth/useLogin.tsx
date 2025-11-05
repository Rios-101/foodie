import AsyncStorage from "@react-native-async-storage/async-storage";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "expo-router";
import { useDispatch } from "react-redux";
import { setCredentials } from "../../store/Slice/authSlice";
import { login } from "../../utils/endpoint";
import { APICall } from "../../utils/functions";

export function useLogin() {
    const dispatch = useDispatch();
    const router = useRouter();

    return useMutation({
        mutationFn: async (data: { email: string; password: string }) => {

            const response = await APICall(login, data, true);
            return response?.data;
        },
        onSuccess: async (data) => {
            const authData = {
                user: data.data.user,
                accessToken: data.access_token,
                refreshToken: "", // or use if API gives one
            };

            // ✅ Save to Redux
            dispatch(setCredentials(authData));

            // ✅ Persist to AsyncStorage
            await AsyncStorage.setItem("auth", JSON.stringify(authData));

            // ✅ Navigate after login
            router.replace("/");

        },
    });
}
