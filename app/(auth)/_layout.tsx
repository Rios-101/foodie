import { images } from '@/constant'
import { Slot } from 'expo-router'
import React, { useEffect, useState } from 'react'
import { Image, ImageBackground, Keyboard, KeyboardAvoidingView, Platform, Text, View } from 'react-native'

const Layout = () => {

    const [keyboardVisible, setKeyboardVisible] = useState(false);

    useEffect(() => {
        const showSub = Keyboard.addListener("keyboardDidShow", () => setKeyboardVisible(true));
        const hideSub = Keyboard.addListener("keyboardDidHide", () => setKeyboardVisible(false));

        return () => {
            showSub.remove();
            hideSub.remove();
        };
    }, []);

    return (
        <KeyboardAvoidingView
            behavior={
                keyboardVisible
                    ? Platform.OS === "ios"
                        ? "padding"
                        : "height"
                    : undefined // ⬅️ disables KAV when keyboard hidden
            }
            style={{ flex: 1, backgroundColor: "#fff" }}
        >
            {/* 🔹 Header takes 35% */}
            <View style={{ flex: 0.35 }}>
                <ImageBackground
                    source={images.login}
                    className="size-full rounded-b-lg"
                    resizeMode="cover"
                >
                    {/* Dark Overlay */}
                    <View className="absolute inset-0 bg-black/60 rounded-b-lg" />

                    {/* Content above overlay */}
                    <View className="flex-1 justify-start items-start p-5">
                        <View className='pt-10 pl-2'>
                            <Image
                                source={images.logo}
                                className='w-[76px] h-[76px]'
                                resizeMode='contain'
                            />
                            <View className='pt-14'>
                                <Text className='font-quicksand-bold text-3xl text-white'>
                                    Get Started now
                                </Text>
                                <Text className='font-quicksand-semibold text-white pt-2'>
                                    Create an account or log in to explore
                                </Text>
                            </View>
                        </View>
                    </View>
                </ImageBackground>
            </View>

            {/* 🔹 Body (SignIn will render here) → takes 65% */}
            <View style={{ flex: 0.65, marginTop: -30, zIndex: 10 }}>
                <Slot />
            </View>
        </KeyboardAvoidingView>
    )
}

export default Layout

