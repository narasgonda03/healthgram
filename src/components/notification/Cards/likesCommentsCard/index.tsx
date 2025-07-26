import Image from 'next/image';

type Props = {
  name: string;
  image: string;
  message: string;
  time: string;
  postImage?: string;
};

export default function LikesCommentsCard({
  name,
  image,
  message,
  time,
  postImage,
}: Props) {
  return (
    <div className="flex items-center justify-between rounded-lg bg-white p-2 shadow">
      <div className="flex items-center gap-3">
        <Image
          src={image}
          alt={name}
          width={40}
          height={40}
          className="rounded-full object-cover"
        />
        <div className="text-sm">
          <p className="font-semibold">
            {name} <span className="font-medium text-gray-800">{message}</span>
            <span className="font-medium text-gray-500"> {time}</span>
          </p>
        </div>
      </div>

      {postImage && (
        <Image
          src={postImage}
          alt="Post"
          width={50}
          height={50}
          className="rounded-md object-cover"
        />
      )}
    </div>
  );
}
