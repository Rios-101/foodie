import React, { useRef } from "react";
import { NativeSyntheticEvent, TextInput, TextInputKeyPressEventData, View } from "react-native";

type OtpInputProps = {
    length?: number; // number of digits
    value: string; // controlled value
    onChange: (otp: string) => void; // called on every digit change
};

const OtpInput: React.FC<OtpInputProps> = ({ length = 6, value, onChange }) => {
    const inputs = useRef<(TextInput | null)[]>([]);

    const handleChange = (text: string, index: number) => {
        // If user pastes a full OTP, handle it here
        if (text.length > 1) {
            const pasted = text.slice(0, length).split("");
            const newOtp = pasted.join("").padEnd(length, "");
            onChange(newOtp);

            // Move focus to last filled input
            inputs.current[Math.min(pasted.length, length) - 1]?.focus();
            return;
        }

        const otpArray = value.split("");
        otpArray[index] = text.slice(-1);
        const newOtp = otpArray.join("").padEnd(length, "");
        onChange(newOtp);

        if (text && index < length - 1) {
            inputs.current[index + 1]?.focus();
        }
    };

    const handleKeyPress = (e: NativeSyntheticEvent<TextInputKeyPressEventData>, index: number) => {
        if (e.nativeEvent.key === "Backspace" && !value[index] && index > 0) {
            inputs.current[index - 1]?.focus();
        }
    };

    return (
        <View className="flex-row gap-3 justify-center">
            {Array(length)
                .fill(0)
                .map((_, i) => (
                    <TextInput
                        key={i}
                        ref={(el) => {
                            inputs.current[i] = el;
                        }}
                        value={value[i] || ""}
                        onChangeText={(text) => handleChange(text, i)}
                        onKeyPress={(e) => handleKeyPress(e, i)}
                        keyboardType="default"
                        maxLength={length} // allow multiple digits on paste
                        className="w-12 h-12 border border-gray-300 text-center text-lg rounded-md"
                    />
                ))}
        </View>
    );
};

export default OtpInput;
