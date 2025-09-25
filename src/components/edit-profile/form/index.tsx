'use client';

import { useEffect, useState } from 'react';
import {
  useEditProfile,
  useUpdateProfile,
} from '@/hooks/profile/editProfile.action';
import { Skeleton } from '@/components/ui/skeleton';

export default function ProfileForm() {
  const { profile } = useEditProfile();
  const { mutate: updateProfile, isPending } = useUpdateProfile();

  const [formData, setFormData] = useState({
    name: '',
    username: '',
    bio: '',
    specialty: '',
  });

  useEffect(() => {
    if (profile.data) {
      const { firstName, lastName, username, bio } = profile.data;
      setFormData({
        name: `${firstName || ''} ${lastName || ''}`.trim(),
        username: username || '',
        bio: bio || '',
        specialty: '',
      });
    }
  }, [profile.data]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
  const handleSubmit = () => {
    updateProfile(formData, {
      onSuccess: () => {
        alert('Profile updated successfully!');
      },
      onError: () => {
        alert('Failed to update profile');
      },
    });
  };

  if (profile.isLoading) {
    return (
      <div className="flex w-full flex-col rounded-lg bg-white p-6 shadow md:w-2/3">
        <div className="mb-4">
          <Skeleton className="mb-2 h-4 w-20" />
          <Skeleton className="h-10 w-full rounded-lg" />
        </div>

        <div className="mb-4">
          <Skeleton className="mb-2 h-4 w-28" />
          <Skeleton className="h-10 w-full rounded-lg" />
        </div>

        <div className="mb-4">
          <Skeleton className="mb-2 h-4 w-16" />
          <Skeleton className="h-24 w-full rounded-lg" />
        </div>

        <Skeleton className="h-10 w-full rounded-full" />
      </div>
    );
  }

  if (profile.isError) {
    return <p>Error loading profile</p>;
  }
  return (
    <div className="flex w-full flex-col rounded-lg bg-white p-6 shadow md:w-2/3">
      <div className="block text-center text-lg font-semibold md:hidden">
        <h2 className="mb-4 text-lg font-semibold">Profile</h2>
        <div className="mb-2 flex justify-center">
          <img
            src="/user.svg"
            alt="Profile"
            className="mb-2 h-28 w-28 rounded-full border-4 border-white object-cover"
          />
        </div>
        <p className="text-lg font-semibold">{formData.name || 'User Name'}</p>
        <p className="mb-6 text-sm text-gray-500">
          @{formData.username || 'user_name'}
        </p>
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium">Name</label>
        <input
          type="text"
          name="name"
          placeholder="Enter name"
          value={formData.name}
          onChange={handleChange}
          className="mt-1 w-full rounded-lg border border-[#ccc] px-3 py-2 outline-none"
        />
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium">User Name</label>
        <input
          type="text"
          name="username"
          placeholder="@user_name"
          value={formData.username}
          onChange={handleChange}
          className="mt-1 w-full rounded-lg border border-[#ccc] px-3 py-2 outline-none"
        />
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium">Bio</label>
        <textarea
          name="bio"
          placeholder="Enter details"
          value={formData.bio}
          onChange={handleChange}
          className="mt-1 h-24 w-full rounded-lg border border-[#ccc] px-3 py-2 outline-none"
        />
      </div>

      {/* <div className="mb-4">
        <label className="block text-sm font-medium">Specialty</label>
        <select
          name="specialty"
          value={formData.specialty}
          onChange={handleChange}
          className="mt-1 w-full rounded-lg border border-[#ccc] px-3 py-2 outline-none"
        >
          <option value="">Select</option>
          <option value="fitness">Fitness</option>
          <option value="nutrition">Nutrition</option>
          <option value="yoga">Yoga</option>
        </select>
      </div> */}

      <button
        onClick={handleSubmit}
        disabled={isPending}
        className="w-full rounded-full bg-[#312e81] py-2 font-semibold text-white hover:bg-[#3730a3] disabled:opacity-50"
      >
        {isPending ? 'Saving...' : 'Save'}
      </button>
    </div>
  );
}
