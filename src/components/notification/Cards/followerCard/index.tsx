import Image from 'next/image';

type Props = {
  name: string;
  image: string;
  time: string;
};

export default function FollowerCard({ name, image, time }: Props) {
  return (
    <div className="bg-white shadow rounded-lg p-3 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <Image
          src={image}
          alt={name}
          width={40}
          height={40}
          className="rounded-full object-cover"
        />
        <div className="text-sm">
          <p className="font-semibold ">
            {name}
            <span className="text-gray-800 font-medium">
              {' '}
              started following you.{' '}
            </span>
            <span className="text-gray-500 font-medium">{time}</span>
          </p>
        </div>
      </div>
      <button className="bg-[#4d4ee2] text-white px-4 py-1 rounded-full text-sm">
        Following
      </button>
    </div>
  );
}
