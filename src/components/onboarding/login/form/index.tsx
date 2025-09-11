'use client';

import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/inputOnboard';
import { loginSchema, LoginInput } from '@/lib/validators/auth';
import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { useLogin } from '@/hooks/auth/login.action';

const Form: React.FC = () => {
  const { loginUser, isPending } = useLogin();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
  });
  const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const onSubmit = async (data: LoginInput) => {
    loginUser(data);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex w-full flex-col gap-4"
    >
      <div className="flex flex-col gap-3 rounded-lg p-3 shadow-shadow desktop:border desktop:border-primary-600 desktop:shadow-none">
        <Input
          label="Email"
          {...register('email')}
          error={errors.email?.message}
          placeholder="Enter your email"
          type="email"
        />
        <div className="relative">
          <Input
            label="Password"
            {...register('password')}
            placeholder="Enter your password"
            type={showPassword ? 'text' : 'password'}
            error={errors.password?.message}
          />
          <button
            type="button"
            onClick={togglePasswordVisibility}
            className="absolute right-2 top-1/2 translate-y-1/4 transform text-gray-500 hover:text-gray-700"
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>
        <Link
          href="/forgot-password"
          className="self-end text-description text-primary-600"
        >
          Forgot Password?
        </Link>
        {/* <div className="flex gap-3">
          <Checkbox id="remember" />
          <label className="text-description" htmlFor="remember">
            Remember me
          </label>
        </div> */}
        {/* <Link href="/" className="text-description">
          Login with OTP instead of Password
        </Link> */}
      </div>
      <Button disabled={isPending} type="submit">
        {isPending ? 'Loading...' : 'Login'}
      </Button>
    </form>
  );
};

export default Form;
