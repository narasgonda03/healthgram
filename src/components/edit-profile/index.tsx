import Header from '../healthgram/header';
import Profile from '../healthgram/profile';
// import ProfileCard from '../notification/Cards';
import ProfileForm from './form';

export default function EditProfileForm() {
  return (
    <div className="w-full lg:sticky">
      <Header />
      <div className="flex flex-col gap-8 p-6 md:flex-row">
        <div className="hidden h-[407px] w-full rounded-lg opacity-100 lg:sticky lg:top-24 lg:block lg:w-[422px]">
          <Profile />
        </div>
        <ProfileForm />
      </div>
    </div>
  );
}
