import React from "react";
import { Text, TouchableOpacity, View } from "react-native";

type ToggleButtonProps = {
    options?: string[];
    activeIndex: number;
    setActiveIndex: (index: number) => void;
    onToggle?: (index: number, option: string) => void; // new prop
};

const ToggleButton: React.FC<ToggleButtonProps> = ({
    options = ["Log In", "Sign Up"],
    activeIndex,
    setActiveIndex,
    onToggle,
}) => {
    const handlePress = (index: number) => {
        setActiveIndex(index);
        if (onToggle) {
            onToggle(index, options[index]);
        }
    };

    return (
        <View className="flex-row rounded-lg border border-gray-300 overflow-hidden bg-gray-100">
            {options.map((option, index) => {
                const isActive = index === activeIndex;
                return (
                    <TouchableOpacity
                        key={index}
                        className={`flex-1 items-center justify-center py-4 ${isActive ? "bg-white" : "bg-transparent"
                            }`}
                        onPress={() => handlePress(index)}
                    >
                        <Text
                            className={`font-quicksand-medium ${isActive ? "text-primary-100" : "text-primary-gray"
                                }`}
                        >
                            {option}
                        </Text>
                    </TouchableOpacity>
                );
            })}
        </View>
    );
};

export default ToggleButton;
