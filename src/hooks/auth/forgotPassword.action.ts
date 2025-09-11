import { useMutation } from '@tanstack/react-query';
import { useToast } from '../use-toast';
import { AuthService } from '@/lib/services/auth.service';
import { useSessionStorage } from 'usehooks-ts';
import { useRouter } from 'next/navigation';

export const useOtp = () => {
  const [email, setEmail, removeEmail] = useSessionStorage('email', '');
  const [otpSent, setOtpSent, removeOtpSent] = useSessionStorage(
    'otpSent',
    false
  );
  const [otpVerified, setOtpVerified, removeOtpVerified] = useSessionStorage(
    'otpVerified',
    false
  );
  return {
    otpSent,
    setOtpSent,
    removeOtpSent,
    otpVerified,
    setOtpVerified,
    removeOtpVerified,
    email,
    setEmail,
    removeEmail,
  };
};

export const useForgotPassword = () => {
  const { setOtpSent, setEmail } = useOtp();
  const { toast } = useToast();
  const { mutateAsync: forgotPassword, isPending: forgotPasswordPending } =
    useMutation({
      mutationFn: async (email: string) => {
        AuthService.forgotPassword(email)
          .then((res) => {
            setEmail(email);
            setOtpSent(true);
            toast({
              title: 'Success',
              description: 'OTP has been sent to your email address',
            });
            return res;
          })
          .catch(() => {
            toast({
              title: 'Error',
              description: 'Email does not exist',
              variant: 'destructive',
            });
          });
      },
    });

  return {
    forgotPassword,
    forgotPasswordPending,
  };
};

export const useVerifyOtp = () => {
  const { setOtpVerified, removeOtpSent } = useOtp();
  const { toast } = useToast();
  const router = useRouter();
  const { mutateAsync: verifyOtp, isPending: verifyingOtp } = useMutation({
    mutationFn: async (data: any) => {
      await AuthService.verifyOtp(data);
    },
    onSuccess: () => {
      toast({
        title: 'Success',
        description: 'OTP verified successfully',
      });
      removeOtpSent();
      setOtpVerified(true);
      router.push('/reset-password');
    },
    onError: (error: any) => {
      toast({
        title: 'Error',
        description: error?.response?.data?.error?.message,
        variant: 'destructive',
      });
    },
  });

  return {
    verifyOtp,
    verifyingOtp,
  };
};

export const useResetPassword = () => {
  const router = useRouter();
  const { toast } = useToast();
  const { removeOtpSent, removeOtpVerified, removeEmail, email } = useOtp();
  const { mutateAsync: resetPassword, isPending: resetPasswordPending } =
    useMutation({
      mutationFn: async (data: any) =>
        await AuthService.resetPassword({
          email,
          ...data,
        }),
      onSuccess: () => {
        removeEmail();
        removeOtpSent();
        removeOtpVerified();
        toast({
          title: 'Success',
          description: 'Password reset successfully',
        });
        router.push('/login');
      },
      onError: (error: any) => {
        if (
          error?.response?.data?.error?.message ===
          'No OTP verification found for this email.'
        ) {
          toast({
            title: 'Error',
            description: 'OTP Expired',
            variant: 'destructive',
          });
          removeOtpSent();
          removeOtpVerified();
          router.push('/forgot-password');
          return;
        }

        toast({
          title: 'Error',
          description: 'Something went wrong',
          variant: 'destructive',
        });
      },
    });

  return {
    resetPassword,
    resetPasswordPending,
  };
};
