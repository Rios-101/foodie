import Toast from "react-native-toast-message";
import { clearAuth } from "../store/Slice/authSlice";

export const errorMessages = (error: any): string => {
    if (error?.response?.data?.message) {
        return Array.isArray(error.response.data.message)
            ? error.response.data.message[0]
            : error.response.data.message;
    }

    if (error?.response?.data?.error) {
        return Array.isArray(error.response.data.error)
            ? error.response.data.error[0]
            : error.response.data.error;
    }

    if (error?.response?.data?.errors) {
        return Array.isArray(error.response.data.errors)
            ? error.response.data.errors[0]
            : error.response.data.errors;
    }

    return "Something went wrong";
};


export const APICall = async (
    fn: (...args: any[]) => Promise<any>,
    args?: any,
    showSuccessToast: boolean = true,
    showLoadingBar: boolean = false
): Promise<any> => {
    try {
        const response =
            args && typeof args[Symbol.iterator] === "function" && !(typeof args == "string")
                ? await fn(...args)
                : await fn(args);

        // ✅ Show success toast if backend returned a message
        if (showSuccessToast && response?.data?.message) {
            Toast.show({
                type: "success",
                text1: "Success",
                text2: response.data.message,
            });
        }

        return response;
    } catch (error: any) {
        if (error.response) {
            // ✅ Extract a clean message
            const errMsg = errorMessages(error);

            if (showSuccessToast) {
                Toast.show({
                    type: "error",
                    text1: "Request Failed",
                    text2: errMsg,
                });
            }

            if (error.response.status === 401) {
                clearAuth(); // clear Redux auth state
            }
        } else {
            // Network error or unexpected
            Toast.show({
                type: "error",
                text1: "Network Error",
                text2: "Please check your connection and try again.",
            });
        }

        throw error; // let React Query handle it too
    }
};
