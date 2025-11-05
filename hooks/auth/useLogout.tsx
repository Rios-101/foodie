import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { useDispatch } from "react-redux";
import { clearAuth } from "../../store/Slice/authSlice";

export function useLogout() {
    const dispatch = useDispatch();
    const router = useRouter();

    return async () => {
        await AsyncStorage.removeItem("auth");
        dispatch(clearAuth());
        router.replace("/(auth)/signIn");
    };
}
