import Link from 'next/link';
import React from 'react';
import ForgotPasswordForm from './form';

const ForgotPassword: React.FC = () => {
  return (
    <div className="flex h-full flex-col gap-4 desktop:w-[328px] desktop:gap-7">
      <p className="text-description text-black">
        Enter the email address associated with your account and we’ll send you
        a OTP to reset your password.
      </p>
      <ForgotPasswordForm />
      <p className="text-center text-description">
        Don't have an account?{' '}
        <Link className="text-primary-600" href={'/signup'}>
          Sign up
        </Link>
      </p>
    </div>
  );
};

export default ForgotPassword;
