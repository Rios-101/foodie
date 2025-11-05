// hooks/auth/useAuthRehydration.ts
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { setCredentials } from "../../store/Slice/authSlice";

export function useAuthRehydration() {
    const [isRehydrated, setIsRehydrated] = useState(false);
    const dispatch = useDispatch();

    useEffect(() => {
        const loadAuth = async () => {
            try {
                const storedAuth = await AsyncStorage.getItem("auth");
                if (storedAuth) {
                    const parsed = JSON.parse(storedAuth);
                    if (parsed?.accessToken) {
                        dispatch(setCredentials(parsed));
                    }
                }
            } catch (error) {
                console.error("Failed to rehydrate auth:", error);
            } finally {
                setIsRehydrated(true);
            }
        };

        loadAuth();
    }, [dispatch]);

    return isRehydrated;
}
