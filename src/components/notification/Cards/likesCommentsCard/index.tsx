import Image from 'next/image';

type Props = {
  firstName: string;
  lastName: string;
  image: string;
  message: string;
  time: string;
  postImage?: string;
};

export default function LikesCommentsCard({
  firstName,
  lastName,
  image,
  message,
  time,
  postImage,
}: Props) {
  const fullName = `${firstName} ${lastName}`.trim();

  return (
    <div className="flex items-center justify-between rounded-lg bg-white p-3 shadow">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 overflow-hidden rounded-full">
          <Image
            src={image}
            alt={fullName || 'User'}
            width={40}
            height={40}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="text-sm">
          <p className="font-semibold">
            {fullName || 'Unknown'}{' '}
            <span className="font-medium text-gray-800">{message}</span>{' '}
            <span className="font-medium text-gray-500">{time}</span>
          </p>
        </div>
      </div>

      {postImage && !postImage.includes('Default_pfp.svg') && (
        <Image
          src={
            postImage ||
            'https://thumbs.dreamstime.com/b/default-avatar-profile-icon-vector-social-media-user-portrait-176256935.jpg'
          }
          onError={(e) =>
            (e.currentTarget.src =
              'https://thumbs.dreamstime.com/b/default-avatar-profile-icon-vector-social-media-user-portrait-176256935.jpg')
          }
          alt="Post"
          width={50}
          height={50}
          className="rounded-full object-cover"
        />
      )}
    </div>
  );
}
