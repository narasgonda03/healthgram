'use client';

import { useEffect, useState } from 'react';
import {
  useEditProfile,
  useUpdateProfile,
} from '@/hooks/profile/editProfile.action';
import { Skeleton } from '@/components/ui/skeleton';
import { useUploadProfileImage } from '@/hooks/base/uploadFile.action';
import { useToast } from '@/hooks/use-toast';
import { compressImage } from '@/lib/utils';

export default function ProfileForm() {
  const { profile } = useEditProfile();
  const { mutate: updateProfile, isPending } = useUpdateProfile();
  const { uploadProfileImage, uploadingProfileImage } = useUploadProfileImage();
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    name: '',
    username: '',
    bio: '',
    specialty: '',
    displayImageLink: '',
  });

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  useEffect(() => {
    if (profile.data) {
      const { firstName, lastName, username, bio, displayImageLink } =
        profile.data;
      setFormData({
        name: `${firstName || ''} ${lastName || ''}`.trim(),
        username: username || '',
        bio: bio || '',
        specialty: '',
        displayImageLink: displayImageLink || '',
      });
      setImagePreview(displayImageLink || '');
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

  const handleImageSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const compressedFile = await compressImage(file);
      setSelectedFile(compressedFile);
      setImagePreview(URL.createObjectURL(compressedFile));
    } catch (error) {
      console.error('Image compression failed:', error);
    }
  };

  const handleImageUpload = async () => {
    if (!selectedFile) return;

    try {
      const { profileImage } = await uploadProfileImage({
        file: selectedFile,
        type: 'profile',
      });
      setFormData((prev) => ({ ...prev, displayImageLink: profileImage }));
      setImagePreview(profileImage);
      setSelectedFile(null);
      toast({
        title: 'Image Uploaded',
        description: 'Profile image uploaded successfully.',
      });
    } catch (error) {
      console.error('File upload failed:', error);
      toast({
        title: 'Error',
        description: 'Failed to upload the image. Please try again.',
        variant: 'destructive',
      });
    }
  };

  const handleSubmit = () => {
    const data = new FormData();
    data.append('name', formData.name);
    data.append('username', formData.username);
    data.append('bio', formData.bio);
    data.append('specialty', formData.specialty);
    data.append('displayImageLink', formData.displayImageLink);

    updateProfile(data, {
      onSuccess: () => {
        toast({
          title: 'Success',
          description: 'Profile updated successfully!',
        });
      },
      onError: () => {
        toast({
          title: 'Error',
          description: 'Failed to update profile',
          variant: 'destructive',
        });
      },
    });
  };

  if (profile.isLoading) {
    return (
      <div className="flex w-full flex-col rounded-lg bg-white p-6 shadow md:w-2/3">
        <div className="mb-6 flex flex-col items-center">
          <Skeleton className="mb-4 h-28 w-28 rounded-full" />
          <Skeleton className="mb-2 h-6 w-24 rounded-full" />
          <Skeleton className="h-8 w-32 rounded-full" />
        </div>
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
      <div className="mb-4 flex flex-col items-center">
        <div className="mb-2">
          <img
            src={imagePreview || '/user.svg'}
            alt="Profile"
            className="h-28 w-28 rounded-full border-4 border-white object-cover"
            onError={(e) => (e.currentTarget.src = '/user.svg')}
          />
        </div>
        <input
          type="file"
          accept="image/*"
          className="hidden"
          id="profileImage"
          onChange={handleImageSelect}
        />
        <label
          htmlFor="profileImage"
          className="mb-2 cursor-pointer text-primary-600 underline"
        >
          Select Photo
        </label>
        <button
          type="button"
          onClick={handleImageUpload}
          disabled={uploadingProfileImage || !selectedFile}
          className="mb-4 rounded-full bg-[#312e81] px-4 py-2 text-white disabled:opacity-50"
        >
          {uploadingProfileImage ? 'Uploading...' : 'Upload Image'}
        </button>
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
