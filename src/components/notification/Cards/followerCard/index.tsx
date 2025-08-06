import Image from 'next/image';

type Props = {
  firstName: string;
  lastName: string;
  image: string;
  createdAt: string;
};

export default function FollowerCard({
  firstName,
  lastName,
  image,
  createdAt,
}: Props) {
  const fullName = `${firstName} ${lastName}`.trim();

  return (
    <div className="flex items-center justify-between rounded-lg bg-white p-3 shadow">
      <div className="flex items-center gap-3">
        <Image
          src={image}
          alt={fullName}
          width={40}
          height={40}
          className="rounded-full object-cover"
        />
        <div className="text-sm">
          <p className="font-semibold">
            {fullName || 'User'}{' '}
            <span className="font-medium text-gray-800">
              started following you.{' '}
            </span>
            <span className="font-medium text-gray-500">{createdAt}</span>
          </p>
        </div>
      </div>
      <button className="rounded-full bg-[#4d4ee2] px-4 py-1 text-sm text-white">
        Following
      </button>
    </div>
  );
}
