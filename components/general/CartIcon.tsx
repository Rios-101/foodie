import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import React from "react";
import { Pressable, Text, View } from "react-native";

type IconButtonWithBadgeProps = {
    iconName: keyof typeof MaterialCommunityIcons.glyphMap; // only allow valid MaterialCommunityIcons names
    size?: number;
    color?: string;
    backgroundColor?: string;
    count?: number;
    onPress?: () => void;
};

export const CartIcon: React.FC<IconButtonWithBadgeProps> = ({
    iconName,
    size = 20,
    color = "white",
    backgroundColor = "#181C2E",
    count = 0,
    onPress,
}) => {
    return (
        <Pressable
            onPress={onPress}
            className="w-10 h-10 rounded-full items-center justify-center relative"
            style={{ backgroundColor }}
        >
            <MaterialCommunityIcons name={iconName} size={size} color={color} />

            {count > 0 && (
                <View className="absolute -top-1 -right-1 bg-orange-500 rounded-full w-5 h-5 items-center justify-center">
                    <Text className="text-white text-xs font-bold">{count}</Text>
                </View>
            )}
        </Pressable>
    );
};
