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
        <div className="bg-white shadow rounded-lg p-2 flex items-center justify-between">
            <div className="flex items-center gap-3">
                <Image
                    src={image}
                    alt={name}
                    width={40}
                    height={40}
                    className="rounded-full object-cover"
                />
                <div className="text-sm ">
                    <p className="font-semibold">
                        {name} {' '}
                        <span className="text-gray-800 font-medium">
                            {message}
                        </span>
                        <span className="text-gray-500 font-medium">{' '} {time}</span>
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
