import { Button } from '@/components/ui/button';

const VerifyAccount = () => {
  return (
    <div className="flex flex-col justify-center gap-6 rounded-lg p-4 text-center shadow-shadow desktop:h-full desktop:w-[328px] desktop:gap-14 desktop:p-0 desktop:shadow-none">
      <h1 className="text-heading-1 text-primary-700">
        Confirm your Registration
      </h1>
      <div className="flex flex-col gap-4">
        <p className="text-heading-2">
          Thank you for signing up with HealthFirstPriority! Please click the
          button below to confirm your registration.
        </p>
        <Button>Confirm</Button>
        <p className="text-center text-description text-gray-400">
          If you didn&apos;t request this, please ignore this email.
        </p>
      </div>
    </div>
  );
};

export default VerifyAccount;
