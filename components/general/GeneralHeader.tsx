import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import React from "react";
import { Pressable, Text, View } from "react-native";
import { CartIcon } from './CartIcon';

type HeaderProps = {
    location: string;
    cartCount?: number;
    onLocationPress?: () => void;
    onCartPress?: () => void;
};

export const GeneralHeader: React.FC<HeaderProps> = ({
    location,
    cartCount = 0,
    onLocationPress,
    onCartPress,
}) => {
    return (
        <View className="flex-row items-center justify-between py-7 ">
            {/* LEFT: Deliver To + Location */}
            <Pressable onPress={onLocationPress}>
                <Text className="text-xs text-primary-100 font-quicksand-bold">
                    DELIVER TO
                </Text>
                <View className="flex-row items-center gap-2">
                    <Text className="text-base font-quicksand-semibold text-primary-black">
                        {location}
                    </Text>
                    <FontAwesome6 name="caret-down" size={14} color="black" />
                </View>
            </Pressable>

            {/* RIGHT: Cart with Badge */}
            {/* <Pressable
                onPress={onCartPress}
                className="w-10 h-10 rounded-full bg-[#181C2E] items-center justify-center relative"
            >
                <MaterialCommunityIcons name="shopping-outline" size={20} color="white" />

                {cartCount > 0 && (
                    <View className="absolute -top-1 -right-1 bg-orange-500 rounded-full w-5 h-5 items-center justify-center">
                        <Text className="text-white text-xs font-bold">{cartCount}</Text>
                    </View>
                )}
            </Pressable> */}
            <CartIcon iconName='shopping-outline' onPress={onCartPress} count={cartCount} />
        </View>
    );
};
