import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import React from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";


type OfferCardProps = {
    title: string;
    id: number
    image: any;
    color: string;
    price?: string;
    onPress?: () => void;
};


export const OfferCard: React.FC<OfferCardProps> = ({
    id,
    title,
    image,
    color,
    price,
    onPress,
}) => {

    const isPizza = id === 3;
    const isCombo = id === 1;

    return (
        <TouchableOpacity
            className="rounded-[20px] overflow-hidden mb-4 w-full h-[225px]"
            style={{ backgroundColor: color }}
            onPress={onPress}
        >
            <View
                className={`items-center relative flex-1 ${id === 1 || id === 3 ? "flex-row" : "flex-row-reverse"
                    }`}
            >
                {/* Left side: text */}
                {id === 1 ? (<View className="w-1/4 flex-col pl-5 justify-around h-full">
                    <Text className="text-white text-4xl w-[164px] font-rubik-bold ">{title}</Text>
                    {price && (
                        <Text className="text-white font-rubik-bold text-2xl mt-1">{price}</Text>
                    )}
                </View>) : (
                    <View className={`${id === 2 || id === 4 ? `w-2/4 pl-4` : `w-1/4 pl-4`}`}>
                        <Text className="text-white text-4xl w-[182px] mb-6 font-rubik-bold">{title}</Text>
                        <View className="w-[36px] border border-white rounded-[60px] flex-row justify-center items-center">
                            <FontAwesome6 name="arrow-right-long" size={20} color="white" />
                        </View>
                    </View>
                )}


                {/* Right side: image */}
                {id === 2 || id === 4 ? (<View className={`w-2/4 h-full rounded-lg`}>
                    <Image source={image} className="w-[188px] h-[168px] mt-10" resizeMode="contain" />
                </View>) : (<Image source={image} className="w-3/4 h-full rounded-lg" resizeMode="contain" />)}

            </View>


        </TouchableOpacity>
    );
};
