// 'use client';

// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { PasswordInput, passwordSchema } from '@/lib/validators/auth';
// import { zodResolver } from '@hookform/resolvers/zod';
// import { Check } from 'lucide-react';
// import React, { useRef } from 'react';
// import { useForm } from 'react-hook-form';

// const ResetPassword: React.FC = () => {
//   const checksRef = useRef<HTMLParagraphElement[]>([]);
//   const buttonRef = useRef<HTMLButtonElement | null>(null);

//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//   } = useForm<PasswordInput>({
//     resolver: zodResolver(passwordSchema),
//   });

//   const onSubmit = async (data: PasswordInput) => {
//     console.log(data);
//   };

//   const passwordCriteria = [
//     {
//       regex: /.{8,}/,
//       label: 'At least 8 characters',
//     },
//     {
//       regex: /[a-z]/,
//       label: 'At least one lowercase letter (a-z)',
//     },
//     {
//       regex: /[A-Z]/,
//       label: 'At least one uppercase letter (A-Z)',
//     },
//     {
//       regex: /\d/,
//       label: 'At least one number (0-9)',
//     },
//     {
//       regex: /[\W_]/,
//       label: 'At least one special character (e.g. !@#$%^&*)',
//     },
//   ];

//   return (
//     <form
//       className="flex flex-col gap-4 desktop:max-w-[328px]"
//       onSubmit={handleSubmit(onSubmit)}
//     >
//       <p className="text-description">
//         Create a new password for your profile.
//       </p>
//       <div className="flex flex-col gap-4 shadow-shadow p-4">
//         <Input
//           type="password"
//           label="New Password"
//           placeholder="Enter new password"
//           {...register('password')}
//         />
//         <Input
//           type="password"
//           label="Confirm Password"
//           placeholder="Confirm password"
//         />
//         <div className="flex flex-col gap-2 text-description">
//           <p>
//             <Check size={14} />
//             At least 8 characters
//           </p>
//           <p>
//             <Check size={14} />
//             At least one lowercase letter (a-z)
//           </p>
//           <p>
//             <Check size={14} />
//             At least one uppercase letter (A-Z)
//           </p>
//           <p>
//             <Check size={14} />
//             At least one number (0-9)
//           </p>
//           <p>
//             <Check size={14} />
//             At least one special character (e.g. !@#$%^&*)
//           </p>
//           <p>
//             <Check size={14} />
//             Passwords must match
//           </p>
//         </div>
//       </div>
//       <Button>Change Password</Button>
//     </form>
//   );
// };

// export default ResetPassword;

'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/inputOnboard';
import { useResetPassword } from '@/hooks/auth/forgotPassword.action';
import { PasswordInput, passwordSchema } from '@/lib/validators/auth';
import { zodResolver } from '@hookform/resolvers/zod';
import { Check } from 'lucide-react';
import React from 'react';
import { useForm } from 'react-hook-form';

const ResetPassword: React.FC = () => {
  const { register, handleSubmit, watch } = useForm<PasswordInput>({
    resolver: zodResolver(passwordSchema),
  });

  const { resetPassword, resetPasswordPending } = useResetPassword();

  const passwordValue = watch('password', ''); // Watch the password field

  const passwordCriteria = [
    {
      regex: /.{8,}/,
      label: 'At least 8 characters',
    },
    {
      regex: /[a-z]/,
      label: 'At least one lowercase letter (a-z)',
    },
    {
      regex: /[A-Z]/,
      label: 'At least one uppercase letter (A-Z)',
    },
    {
      regex: /\d/,
      label: 'At least one number (0-9)',
    },
    {
      regex: /[\W_]/,
      label: 'At least one special character (e.g. !@#$%^&*)',
    },
  ];

  const confirmPassword = watch('confirmPassword', ''); // Watch the confirm password field

  const allCriteriaMet = passwordCriteria.every((criterion) =>
    criterion.regex.test(passwordValue)
  );
  const passwordsMatch = passwordValue === confirmPassword;

  const onSubmit = async (data: PasswordInput) => {
    await resetPassword({
      new_password: data.password,
    });
  };

  return (
    <form
      className="flex flex-col gap-4 desktop:w-[328px] desktop:gap-7"
      onSubmit={handleSubmit(onSubmit)}
    >
      <p className="text-description">
        Create a new password for your profile.
      </p>
      <div className="flex flex-col gap-4 p-4 shadow-shadow desktop:gap-7 desktop:p-0 desktop:shadow-none">
        <Input
          type="password"
          label="New Password"
          placeholder="Enter new password"
          {...register('password')}
        />
        <Input
          type="password"
          label="Confirm Password"
          placeholder="Confirm password"
          {...register('confirmPassword')}
        />
        <div className="flex flex-col gap-2 text-description">
          {passwordCriteria.map((criterion, index) => (
            <p
              key={index}
              className={`flex items-center gap-2 ${
                criterion.regex.test(passwordValue)
                  ? 'text-green-500'
                  : 'text-gray-500'
              }`}
            >
              {criterion.regex.test(passwordValue) ? (
                <Check size={14} className="text-green-500" />
              ) : (
                <span className="h-2 w-2 rounded-full bg-gray-500" />
              )}
              {criterion.label}
            </p>
          ))}
          <p
            className={`flex items-center gap-2 ${
              passwordsMatch ? 'text-green-500' : 'text-gray-500'
            }`}
          >
            {passwordsMatch ? (
              <Check size={14} className="text-green-500" />
            ) : (
              <span className="h-2 w-2 rounded-full bg-gray-500" />
            )}
            Passwords must match
          </p>
        </div>
      </div>
      <Button
        disabled={!allCriteriaMet || !passwordsMatch || resetPasswordPending}
        // className={`${
        //   allCriteriaMet && passwordsMatch ? 'bg-primary' : 'bg-gray-300'
        // }`}
      >
        Change Password
      </Button>
    </form>
  );
};

export default ResetPassword;
