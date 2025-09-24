import { clsx, type ClassValue } from 'clsx';
import imageCompression from 'browser-image-compression';
import { twMerge } from 'tailwind-merge';
import Cookies from 'js-cookie';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const getToken = (): JWT | '' => {
  const token = Cookies.get('access_token');
  return token ? `Bearer ${token}` : '';
};
export const compressImage = async (image: File) => {
  const options = {
    maxSizeMB: 1,
    maxWidthOrHeight: 1920,
    useWebWorker: true,
    minQuality: 0.8,
  };
  try {
    const compressedFile = await imageCompression(image, options);
    console.log(
      'compressedFile instanceof Blob',
      compressedFile instanceof Blob
    );
    console.log(`compressedFile size ${compressedFile.size / 1024 / 1024} MB`);

    return compressedFile;
  } catch (err) {
    console.log(err);

    throw new Error(
      'Image compression failed. Please try again with a different image.'
    );
  }
};
