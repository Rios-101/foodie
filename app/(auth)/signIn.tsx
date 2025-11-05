import { FormikInput } from '@/components/formik/FormikInput';
import { CustomButton } from '@/components/general/Button';
import ToggleButton from '@/components/general/ToggleButton';
import { useLogin } from '@/hooks/auth/useLogin';
import Feather from '@expo/vector-icons/Feather';
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as LocalAuthentication from "expo-local-authentication";
import { Link, usePathname, useRouter } from "expo-router";
import { Formik } from 'formik';
import React, { useEffect, useState } from 'react';
import { Alert, Text, TouchableOpacity, View } from 'react-native';
import { useDispatch } from "react-redux";
import * as Yup from "yup";
import { setCredentials } from "../../store/Slice/authSlice";

// ✅ Validation Schema
const LoginSchema = Yup.object().shape({
  email: Yup.string().email("Invalid email").required("Required"),
  password: Yup.string().min(6, "At least 6 characters").required("Required"),
});

const SignIn = () => {
  const [hidePassword, setHidePassword] = useState(true);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [canUseBiometric, setCanUseBiometric] = useState(false);

  const pathname = usePathname();
  const router = useRouter();
  const dispatch = useDispatch();

  const { mutate: Login, isPending } = useLogin();

  // ✅ Check if biometrics available AND session exists
  useEffect(() => {
    (async () => {
      const compatible = await LocalAuthentication.hasHardwareAsync();
      const enrolled = await LocalAuthentication.isEnrolledAsync();

      if (compatible && enrolled) {
        const savedAuth = await AsyncStorage.getItem("auth");
        if (savedAuth) {
          setCanUseBiometric(true);
        }
      }
    })();
  }, []);

  // ✅ Handle biometric login
  const handleBiometricLogin = async () => {
    const result = await LocalAuthentication.authenticateAsync({
      promptMessage: "Login with fingerprint",
      fallbackLabel: "Use password",
    });
    console.log(result, "result");


    if (result.success) {
      const savedAuth = await AsyncStorage.getItem("auth");
      if (savedAuth) {
        const parsed = JSON.parse(savedAuth);
        dispatch(setCredentials({
          user: parsed.data.user,
          accessToken: parsed.access_token,
          refreshToken: "", // if you use refresh token, restore it too
        }));
        router.replace("/");
      } else {
        Alert.alert("No saved session", "Please login with email/password first.");
      }
    } else {
      Alert.alert("Authentication failed", "Try again or use password.");
    }
  };

  useEffect(() => {
    if (pathname === "/sign-in") {
      setActiveIndex(0);
    } else if (pathname === "/sign-up") {
      setActiveIndex(1);
    }
  }, [pathname]);

  return (
    <Formik
      initialValues={{ email: "", password: "" }}
      validationSchema={LoginSchema}
      onSubmit={async (values, { setSubmitting }) => {
        Login(values);
        setSubmitting(false);
      }}
    >
      {({ handleSubmit }) => (
        <View className="flex-1 px-5 bg-white pt-14 rounded-t-3xl">

          <View className='mb-10'>
            <ToggleButton
              options={["Log In", "Sign Up"]}
              activeIndex={activeIndex}
              setActiveIndex={setActiveIndex}
              onToggle={(index, option) => {
                if (index === 0) router.push("/signIn");
                else router.push("/signon");
              }}
            />
          </View>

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

          {/* Login Button */}
          <CustomButton
            title="Login"
            textColor='text-white'
            variant='primary'
            onPress={handleSubmit}
            isLoading={isPending}
            disabled={isPending}
          />

          {/* ✅ Fingerprint Login Button only if session exists */}
          {canUseBiometric && (
            <TouchableOpacity
              onPress={handleBiometricLogin}
              className="mt-5 p-3 border border-gray-300 rounded-lg items-center"
            >
              <Text className="text-primary-100 font-quicksand-medium">
                Login with Fingerprint
              </Text>
            </TouchableOpacity>
          )}

          {/* Footer */}
          <View className="flex justify-center mt-8 flex-row gap-2">
            <Text className="base-regular font-quicksand-medium text-primary-gray">
              Don&apos;t have an account?
            </Text>
            <Link href="/signon" className="base-bold font-quicksand-medium text-primary-100">
              Sign Up
            </Link>
          </View>
        </View>
      )}
    </Formik>
  );
}

export default SignIn;
