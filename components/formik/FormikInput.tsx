// components/CustomInput.tsx
import { useField } from "formik";
import React from "react";
import { Text, TextInput, TextInputProps, TouchableOpacity, View } from "react-native";

interface CustomInputProps extends TextInputProps {
    name: string;
    label?: string;                // ✅ new label prop
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
    onRightIconPress?: () => void;
}

export const FormikInput: React.FC<CustomInputProps> = ({
    name,
    label,
    leftIcon,
    rightIcon,
    onRightIconPress,
    ...props
}) => {
    const [field, meta, helpers] = useField(name);

    return (
        <View className="mb-6">
            {/* ✅ Label */}
            {label && (
                <Text className="text-primary-gray font-quicksand mb-1 ">
                    {label}
                </Text>
            )}

            {/* Input wrapper so icons fit inside */}
            <View className="flex-row items-center border-b border-primary-gray-100">
                {leftIcon && <View className="mr-2">{leftIcon}</View>}

                <TextInput
                    value={field.value}
                    onChangeText={helpers.setValue}
                    onBlur={() => helpers.setTouched(true)}
                    {...props}
                    className="flex-1 text-lg font-quicksand-semibold py-1"
                />

                {rightIcon && (
                    <TouchableOpacity onPress={onRightIconPress}>
                        <View className="ml-2">{rightIcon}</View>
                    </TouchableOpacity>
                )}
            </View>

            {/* Error message */}
            {meta.touched && meta.error ? (
                <Text className="text-red-500 text-sm mt-1">{meta.error}</Text>
            ) : null}
        </View>
    );
};
