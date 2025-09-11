import React from 'react';
import { Button } from '@/components/ui/button';
import Form from '../login/form';
import { Mail } from 'lucide-react';
import Header from '@/components/onboarding/header';

const Login: React.FC = () => {
  return (
    <div className="flex flex-col gap-4 desktop:w-[328px]">
      <Header />
      <Form />
      <div className="flex items-center justify-between gap-2 px-6">
        <span className="flex-1 border-t border-primary-600" />
        <span className="text-description text-primary-600">Or</span>
        <span className="flex-1 border-t border-primary-600" />
      </div>

      {/* <Button variant={'outline'} className="flex gap-2.5 items-center">
        <img src="/Assets/google.svg" alt="" />
        Sign in with Google
      </Button> */}

      {/* <div className="flex items-center justify-between gap-2 px-6">
        <span className="border-t flex-1 border-primary-600 " />
        <span className="text-description text-primary-600">Or</span>
        <span className="border-t flex-1 border-primary-600 " />
      </div> */}

      <Button variant={'outline'} className="flex items-center gap-2.5">
        <Mail />
        Use Corporate Email
      </Button>
    </div>
  );
};

export default Login;
