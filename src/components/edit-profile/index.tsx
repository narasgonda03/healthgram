import Profile from '../healthgram/profile';
// import ProfileCard from '../notification/Cards';
import ProfileForm from './from';

export default function EditProfileFrom() {
  return (
    <div className="flex flex-col gap-8 bg-[#f6f7fb] p-6 md:flex-row">
      <div className="top-24 h-[407px] w-full rounded-lg opacity-100 lg:sticky lg:w-[422px]">
        <Profile />
      </div>
      <ProfileForm />
    </div>
  );
}
