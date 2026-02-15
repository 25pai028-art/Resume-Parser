import type { Metadata } from 'next';
import AuthForm from '@/components/AuthForm';

export const metadata: Metadata = {
  title: 'Resume Parser - Sign Up',
  description: 'Create a new account to start parsing resumes',
};

export default function SignUp() {
  return (
    <div>
      <AuthForm isSignUp={true} />
    </div>
  );
}
