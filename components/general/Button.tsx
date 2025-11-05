// components/CustomButton.tsx
import * as Haptics from "expo-haptics";
import React from "react";
import {
    ActivityIndicator,
    Text,
    TouchableOpacity,
    View,
    ViewStyle,
} from "react-native";

interface CustomButtonProps {
    title: string;
    onPress: () => void;
    variant?: "primary" | "danger" | "success" | "outline";
    size?: "sm" | "md" | "lg";
    fullWidth?: boolean;
    disabled?: boolean;
    isLoading?: boolean;
    style?: ViewStyle;
    className?: string; // ✅ allow Tailwind className
    textColor?: string;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
    haptic?: boolean;
}

export const CustomButton: React.FC<CustomButtonProps> = ({
    title,
    onPress,
    variant = "primary",
    size = "md",
    fullWidth = true,
    disabled = false,
    isLoading = false,
    style,
    className,
    textColor,
    leftIcon,
    rightIcon,
    haptic = false,
}) => {
    // background colors by variant
    const variantColors: Record<string, string> = {
        primary: "bg-primary-100",
        danger: "bg-red-500",
        success: "bg-green-500",
        outline: "bg-transparent border border-primary-100",
    };

    // sizes
    const sizeClasses: Record<string, string> = {
        sm: "py-2 px-4",
        md: "py-3 px-6",
        lg: "py-4 px-8",
    };

    const background = disabled ? "bg-gray-400" : variantColors[variant];
    const widthClass = fullWidth ? "w-full" : "self-auto";
    const textColorClass = textColor
        ? textColor
        : variant === "outline"
            ? "text-primary-100"
            : "text-white";

    const handlePress = () => {
        if (haptic) Haptics.selectionAsync();
        onPress();
    };

    return (
        <TouchableOpacity
            onPress={handlePress}
            disabled={disabled || isLoading}
            accessibilityRole="button"
            className={`${background} ${widthClass} ${sizeClasses[size]} rounded-full items-center justify-center flex-row ${className || ""}`} // ✅ merged className
            style={style}
        >
            {isLoading ? (
                <ActivityIndicator size="small" color="#fff" />
            ) : (
                <View className="flex-row items-center space-x-2">
                    {leftIcon && <View className="mr-2">{leftIcon}</View>}
                    <Text className={`${textColorClass} font-semibold text-base`}>
                        {title}
                    </Text>
                    {rightIcon && <View className="ml-2">{rightIcon}</View>}
                </View>
            )}
        </TouchableOpacity>
    );
};
