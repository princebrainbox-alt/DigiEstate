import { Stack } from 'expo-router';
import { AuthScreen } from '@/components/auth/AuthScreen';
import { useRouter } from 'expo-router';

export default function SignUp() {
  const router = useRouter();

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <AuthScreen
        type="signup"
        title="Create Account"
        subtitle="Fill in your details to get started"
        buttonText="Sign Up"
        footerText="Already have an account?"
        footerLink="Sign In"
        onFooterPress={() => router.push('/signin')}
      />
    </>
  );
}
