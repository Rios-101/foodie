// utils/toastConfig.tsx
import { StyleSheet } from "react-native";
import { BaseToast, ErrorToast } from "react-native-toast-message";

export const toastConfig = {
    success: (props: any) => (
        <BaseToast
            {...props}
            style={styles.success}
            contentContainerStyle={styles.contentContainer}
            text1Style={styles.title}
            text2Style={styles.message}
        />
    ),

    error: (props: any) => (
        <ErrorToast
            {...props}
            style={styles.error}
            contentContainerStyle={styles.contentContainer}
            text1Style={styles.title}
            text2Style={styles.message}
        />
    ),

    info: (props: any) => (
        <BaseToast
            {...props}
            style={styles.info}
            contentContainerStyle={styles.contentContainer}
            text1Style={styles.title}
            text2Style={styles.message}
        />
    ),
};

const styles = StyleSheet.create({
    success: {
        borderLeftColor: "#22c55e", // green
        backgroundColor: "#f0fdf4", // light green background
        borderRadius: 12,
        paddingVertical: 6,
    },
    error: {
        borderLeftColor: "#ef4444", // red
        backgroundColor: "#fef2f2", // light red background
        borderRadius: 12,
        paddingVertical: 6,
    },
    info: {
        borderLeftColor: "#3b82f6", // blue
        backgroundColor: "#eff6ff", // light blue background
        borderRadius: 12,
        paddingVertical: 6,
    },
    contentContainer: {
        paddingHorizontal: 12,
    },
    title: {
        fontSize: 15,
        fontWeight: "600",
        color: "#111827", // near-black
    },
    message: {
        fontSize: 13,
        color: "#374151", // gray-700
    },
});
