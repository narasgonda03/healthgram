import ProfileCard from '../notification/Cards';
import ProfileForm from './from';

export default function EditProfileFrom() {
  return (
    <div className="flex flex-col gap-8 bg-[#f6f7fb] p-6 md:flex-row">
      <ProfileCard />
      <ProfileForm />
    </div>
  );
}
