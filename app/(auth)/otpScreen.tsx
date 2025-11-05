import { Link, router } from "expo-router";
import React, { useEffect, useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";

import OtpInput from "@/components/formik/OtpInputProps";
import { CustomButton } from "@/components/general/Button";
import { useOptCode } from "@/hooks/auth/useOptCode";
import { useResetOtp } from "@/hooks/auth/useResetOtp";
import { RootState } from "@/store";
import { useSelector } from "react-redux";

const OtpScreen = () => {
    const [timer, setTimer] = useState(30); // 30s countdown
    const [canResend, setCanResend] = useState(false);
    const [enteredOtp, setEnteredOtp] = useState(""); // keep it simple

    const { email } = useSelector((state: RootState) => state.auth);

    const { mutate: OptCode, isPending } = useOptCode();
    const { mutate: ResetOtp } = useResetOtp();

    const handleOtpComplete = (otp: string) => {
        if (otp.length !== 6) return; // only send when complete
        if (!email) {
            router.replace("/signon");
            return;
        }

        OptCode({ email, otp });
    };

    // 🔥 Auto-submit OTP when all 6 digits are entered
    useEffect(() => {
        if (enteredOtp.length === 6) {
            handleOtpComplete(enteredOtp);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [enteredOtp]);

    // countdown effect
    useEffect(() => {
        let interval: ReturnType<typeof setInterval> | undefined;

        if (timer > 0) {
            setCanResend(false);
            interval = setInterval(() => {
                setTimer((prev) => {
                    if (prev <= 1) {
                        clearInterval(interval);
                        setCanResend(true);
                        return 0;
                    }
                    return prev - 1;
                });
            }, 1000);
        } else {
            setCanResend(true);
        }

        return () => {
            if (interval) clearInterval(interval);
        };
    }, [timer]);

    const handleResend = () => {
        if (!canResend) return;

        setTimer(30);
        setCanResend(false);

        // 🔥 call backend to resend OTP here
        ResetOtp({ email })
    };

    return (
        <View className="flex-1 items-center justify-center bg-white px-5">
            <Text className="text-2xl font-quicksand-semibold mb-6">
                Enter the 6-digit code
            </Text>

            {/* Controlled OTP input */}
            <OtpInput length={6} value={enteredOtp} onChange={setEnteredOtp} />

            <CustomButton
                title="Verify OTP"
                textColor="text-white"
                variant="primary"
                onPress={() => handleOtpComplete(enteredOtp)}
                isLoading={isPending}
                disabled={isPending || enteredOtp.length < 6}
                className="mt-8"
            />

            {/* Resend OTP */}
            <View className="mt-6">
                {canResend ? (
                    <TouchableOpacity onPress={handleResend}>
                        <Text className="text-primary-100 font-quicksand-medium">
                            Resend OTP
                        </Text>
                    </TouchableOpacity>
                ) : (
                    <Text className="text-gray-400">Resend available in {timer}s</Text>
                )}
            </View>

            <View className="flex justify-center mt-8 flex-row gap-2">
                <Text className="base-regular font-quicksand-medium text-primary-gray">
                    Already have an account?
                </Text>
                <Link
                    href="/signIn"
                    className="base-bold font-quicksand-medium text-primary-100"
                >
                    Log In
                </Link>
            </View>
        </View>
    );
};

export default OtpScreen;
