import type { Metadata } from 'next';
import AuthForm from '@/components/AuthForm';

export const metadata: Metadata = {
  title: 'Resume Parser - Authentication',
  description: 'Sign in or create an account to start parsing resumes',
};

export default function Auth() {
  return (
    <div>
      <AuthForm isSignUp={false} />
    </div>
  );
}
