import { RootState } from '@/store';
import { Redirect } from 'expo-router';
import { useSelector } from 'react-redux';

export default function IndexRedirect() {
    const { accessToken } = useSelector((state: RootState) => state.auth);

    // ✅ If logged in → go to tabs
    if (accessToken) {
        return <Redirect href="/(tabs)" />;
    }

    // ❌ If not logged in → go to auth
    return <Redirect href="/(auth)/signIn" />;
}