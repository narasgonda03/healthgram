'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/inputOnboard';
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from '@/components/ui/input-otp';
import {
  useForgotPassword,
  useOtp,
  useVerifyOtp,
} from '@/hooks/auth/forgotPassword.action';
import {
  ForgotPasswordInput,
  forgotPasswordSchema,
} from '@/lib/validators/auth';
import { zodResolver } from '@hookform/resolvers/zod';
import { Check } from 'lucide-react';
import React from 'react';
import { useForm } from 'react-hook-form';

const ForgotPasswordForm: React.FC = () => {
  const [otp, setOtp] = React.useState('');

  const { forgotPassword } = useForgotPassword();

  const { otpSent, email } = useOtp();

  const { verifyOtp } = useVerifyOtp();

  const {
    handleSubmit,
    watch,
    register,
    formState: { errors },
  } = useForm<ForgotPasswordInput>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const handleSendOtp = async (data: ForgotPasswordInput) => {
    await forgotPassword(data.email);
  };

  const handleVerifyOtp = async (data: any) => {
    if (otp.length !== 6) return;
    await verifyOtp({ ...data, otp });
  };

  return (
    <div className="flex flex-col gap-4 desktop:gap-7">
      <div className="flex flex-col gap-2 p-3 shadow-shadow desktop:gap-7 desktop:p-0 desktop:shadow-none">
        <Input
          label="Email"
          {...register('email')}
          value={watch('email') || email}
          error={errors.email?.message}
          placeholder="Enter your email"
          type="email"
        />

        {otpSent && (
          <div className="flex flex-col gap-2 desktop:gap-7">
            <div>
              <label className="cursor-pointer text-heading-3">Enter OTP</label>
              <InputOTP onChange={(otp) => setOtp(otp)} maxLength={6}>
                <InputOTPGroup className="w-full justify-center gap-2">
                  <InputOTPSlot index={0} />
                  <InputOTPSlot index={1} />
                  <InputOTPSlot index={2} />
                  <InputOTPSlot index={3} />
                  <InputOTPSlot index={4} />
                  <InputOTPSlot index={5} />
                </InputOTPGroup>
              </InputOTP>
            </div>
            <p className="flex items-center gap-1.5 text-description text-green-500 desktop:gap-3">
              <span className="flex size-3.5 items-center justify-center rounded-full bg-green-500">
                <Check className="text-white" size={10} />
              </span>
              OTP has been sent to the email address
            </p>
            <div className="flex items-center justify-center gap-2.5 text-xs text-[#70709E]">
              <p>00:10</p>
              <span className="w h-4 border border-black" />
              <button className="cursor-pointer break-words text-center">
                Resend
                <br />
                OTP
              </button>
            </div>
          </div>
        )}
      </div>
      <Button
        onClick={handleSubmit(handleSendOtp)}
        className={otpSent ? 'hidden' : ''}
        type="button"
      >
        Send OTP
      </Button>
      <Button
        disabled={otp?.length !== 6}
        className={otpSent ? '' : 'hidden'}
        type="button"
        onClick={handleSubmit(handleVerifyOtp)}
      >
        Submit
      </Button>
    </div>
  );
};

export default ForgotPasswordForm;
