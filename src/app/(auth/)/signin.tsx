import { Stack } from 'expo-router';
import { AuthScreen } from '@/components/auth/AuthScreen';
import { useRouter } from 'expo-router';

export default function SignIn() {
  const router = useRouter();

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <AuthScreen
        type="signin"
        title="Welcome Back"
        subtitle="Log in to your account"
        buttonText="Sign In"
        footerText="Don't have an account?"
        footerLink="Sign Up"
        onFooterPress={() => router.push('/signup')}
      />
    </>
  );
}
