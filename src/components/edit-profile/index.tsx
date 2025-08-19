import Profile from '../healthgram/profile';

import ProfileForm from './form';

export default function EditProfileForm() {
  return (
    <div className="flex flex-col gap-8 md:flex-row">
      <div className="w-full md:w-1/3">
        {' '}
        <Profile />
      </div>
      <ProfileForm />
    </div>
  );
}
