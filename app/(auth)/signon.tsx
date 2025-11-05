import { FormikInput } from '@/components/formik/FormikInput';
import { CustomButton } from '@/components/general/Button';
import ToggleButton from '@/components/general/ToggleButton';
import { useSignUp } from '@/hooks/auth/useSignUp';
import Feather from '@expo/vector-icons/Feather';
import { Link, usePathname, useRouter } from "expo-router";
import { Formik } from 'formik';
import React, { useEffect, useState } from 'react';
import { Text, View } from 'react-native';
import * as Yup from "yup";

// ✅ Validation Schema with Yup
const SignUpSchema = Yup.object().shape({
    username: Yup.string().min(3, "At least 3 characters").required("Required"),
    email: Yup.string().email("Invalid email").required("Required"),
    password: Yup.string().min(6, "At least 6 characters").required("Required"),
});

const SignOn = () => {
    const [hidePassword, setHidePassword] = useState(true);
    const [activeIndex, setActiveIndex] = useState<number>(1);

    const { mutate: signUp, isPending } = useSignUp();

    const pathname = usePathname();
    const router = useRouter();

    useEffect(() => {
        if (pathname === "/sign-in") {
            setActiveIndex(0);
        } else if (pathname === "/sign-on") {
            setActiveIndex(1);
        }
    }, [pathname]);

    return (
        <Formik
            initialValues={{ username: "", email: "", password: "" }}
            validationSchema={SignUpSchema}
            onSubmit={async (values) => {
                console.log("ddd");

                signUp({
                    ...values,
                    password_confirmation: values.password,
                });
            }}
        >
            {({ handleSubmit }) => (
                <View className="flex-1 px-5 bg-white pt-14 rounded-t-3xl">

                    <View className='mb-10'>
                        <ToggleButton
                            options={["Log In", "Sign Up"]}
                            activeIndex={activeIndex}
                            setActiveIndex={setActiveIndex}
                            onToggle={(index) => {
                                if (index === 0) {
                                    router.push("/signIn");
                                } else {
                                    router.push("/signon");
                                }
                            }}
                        />
                    </View>

                    {/* Username */}
                    <FormikInput
                        name="username"
                        placeholder="Username"
                        label="Username"
                        autoCapitalize="none"
                    />

                    {/* Email */}
                    <FormikInput
                        name="email"
                        placeholder="Email Address"
                        label="Email Address"
                        keyboardType="email-address"
                        autoCapitalize="none"
                    />

                    {/* Password */}
                    <FormikInput
                        name="password"
                        placeholder="Password"
                        label="Password"
                        secureTextEntry={hidePassword}
                        autoCapitalize="none"
                        rightIcon={
                            <Feather
                                name={hidePassword ? "eye" : "eye-off"}
                                size={20}
                                color="gray"
                            />
                        }
                        onRightIconPress={() => setHidePassword((prev) => !prev)}
                    />

                    {/* Submit Button with Spinner */}
                    <CustomButton
                        title="Sign Up"
                        textColor='text-white'
                        variant='primary'
                        onPress={handleSubmit}
                        isLoading={isPending}
                        disabled={isPending}
                    />

                    <View className="flex justify-center mt-8 flex-row gap-2">
                        <Text className="base-regular font-quicksand-medium text-primary-gray">
                            Already have an account?
                        </Text>
                        <Link href="/signIn" className="base-bold font-quicksand-medium text-primary-100">
                            Log In
                        </Link>
                    </View>
                </View>
            )}
        </Formik>
    );
}

export default SignOn;
